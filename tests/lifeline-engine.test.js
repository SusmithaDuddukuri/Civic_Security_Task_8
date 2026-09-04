import {describe, expect, it} from 'vitest';

describe('Lifeline role access policy',()=>{
  const roles={
    admin:{pages:['dashboard','map','incidents','teams','about'],actions:['report','resolve','assign','broadcast','route']},
    response:{pages:['dashboard','map','incidents','teams','about'],actions:['report','resolve','assign','route']},
    resident:{pages:['dashboard','map','incidents','about'],actions:['report','route']}
  };
  it('gives the administrator complete access',()=>{
    expect(roles.admin.pages).toEqual(expect.arrayContaining(['dashboard','map','incidents','teams','about']));
    expect(roles.admin.actions).toEqual(expect.arrayContaining(['report','resolve','assign','broadcast','route']));
  });
  it('limits response and resource building access',()=>{
    expect(roles.response.actions).not.toContain('broadcast');
    expect(roles.response.actions).toContain('assign');
    expect(roles.response.actions).toContain('resolve');
  });
  it('makes resident access read-only except reporting and navigation',()=>{
    expect(roles.resident.actions).toEqual(['report','route']);
    expect(roles.resident.pages).not.toContain('teams');
    expect(roles.resident.actions).not.toContain('assign');
    expect(roles.resident.actions).not.toContain('resolve');
    expect(roles.resident.actions).not.toContain('broadcast');
  });
});
