import type { Text } from './content.ts';
import type { ServiceSection, ServiceContent } from './service-content-types.ts';

export interface EquipmentDetailContent {
  equipmentId: string;
  heading: Text;
  subtitle: Text;
  intro: Text;
  sections: readonly ServiceSection[];
  quote: ServiceContent['quote'];
  handover: ServiceContent['handover'];
  guideIds?: readonly string[];
  faqIds?: readonly string[];
}
