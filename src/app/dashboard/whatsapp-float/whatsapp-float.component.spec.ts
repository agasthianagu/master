import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhatsappFloatComponent } from './whatsapp-float.component';

describe('WhatsappFloatComponent', () => {
  let component: WhatsappFloatComponent;
  let fixture: ComponentFixture<WhatsappFloatComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WhatsappFloatComponent]
    });
    fixture = TestBed.createComponent(WhatsappFloatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
