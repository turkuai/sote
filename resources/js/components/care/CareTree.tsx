import { saveCareProblemItem } from '@/api/care';
import type { CareProblem } from '@/types/caretree';
import { Dot } from 'lucide-react';
import { useReducer, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ServerGridEditDialog from '../../../../grid/src/ServerGridEditDialog';
import AddItemButton from '../AddItemButton';
import DescriptionForm from '../DescriptionForm';
import Tree from '../tree/Tree';
import { TreeItem } from '../tree/TreeItem';
import { buildCategoryTree } from './buildCategoryTree';

interface CareTreeProps {
  data: CareProblem;
}

type CareTreeAction = {
  type: 'addItem';
  item: CareProblem['planItems'][number];
};

function careTreeReducer(state: CareProblem, action: CareTreeAction): CareProblem {
  switch (action.type) {
    case 'addItem':
      return {
        ...state,
        planItems: [...state.planItems, action.item],
      };
    default:
      return state;
  }
}

export function CareTree({ data: initialData }: CareTreeProps) {
  const { t } = useTranslation();
  const [data, dispatch] = useReducer(careTreeReducer, initialData);

  const [selectedType, setSelectedType] = useState<CareProblem['planItems'][number]['type'] | null>(null);

  const [description, setDescription] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const labels = data.category.map((line) => line);

  const descriptionNode = (
    <TreeItem
      content={
        <div>
          <div style={{ fontSize: '14px', color: '#444' }}>
            {data.description}
            <span style={{ fontSize: '12px', color: '#777', marginLeft: '8px' }}>
              {data.creation_at} | {data.user}
            </span>
          </div>
        </div>
      }
      contentStyle={{ borderBottom: '1px solid #e5e5e5', background: '#fff', padding: '6px' }}
    />
  );

  const categoryTree = buildCategoryTree(labels, descriptionNode);

  function closeDialog() {
    setSelectedType(null);
    setDescription('');
    setSaveError('');
  }

  async function saveDescription() {
    const text = description.trim();

    if (!selectedType || !text || isSaving) {
      return;
    }
    setIsSaving(true);
    setSaveError('');

    try {
      const item = await saveCareProblemItem(data.id, text, selectedType);
      dispatch({ type: 'addItem', item });
      closeDialog();
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Could not save the entry.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <>
      <Tree>
        {categoryTree}

        {/* GOALS */}
        <TreeItem
          content={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>{t('caretree.goal')}</span>
              <AddItemButton
                label={`Lisää: ${t('caretree.goal')}`}
                onClick={() => {
                  setDescription('');
                  setSelectedType('goal');
                }}
              />
            </div>
          }
          contentStyle={{
            fontWeight: 700,
            fontSize: '18px',
            borderBottom: '1px solid #e5e5e5',
          }}
        >
          {data.planItems
            .filter((item) => item.type === 'goal')
            .map((item) => (
              <TreeItem
                key={item.id}
                content={
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Dot size={18} />
                    <div>
                      <div style={{ fontSize: '14px', color: '#444' }}>
                        {item.description}
                        <span style={{ fontSize: '12px', color: '#777', marginLeft: '8px' }}>
                          {item.created_at} | {item.user_name}
                        </span>
                      </div>
                    </div>
                  </div>
                }
                contentStyle={{
                  borderBottom: '1px solid #e5e5e5',
                  background: '#fafafa',
                  padding: '6px',
                }}
              />
            ))}
        </TreeItem>

        {/* ACTIVITIES */}
        <TreeItem
          content={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>{t('caretree.activity')}</span>
              <AddItemButton
                label={`Lisää: ${t('caretree.activity')}`}
                onClick={() => {
                  setDescription('');
                  setSelectedType('activity');
                }}
              />
            </div>
          }
          contentStyle={{
            fontWeight: 700,
            fontSize: '18px',
            marginLeft: '40px',
            borderBottom: '1px solid #e5e5e5',
          }}
        >
          {data.planItems
            .filter((item) => item.type === 'activity')
            .map((item) => (
              <TreeItem
                key={item.id}
                content={
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '40px' }}>
                    <Dot size={18} />
                    <div>
                      <div style={{ fontSize: '14px', color: '#444' }}>
                        {item.description}
                        <span style={{ fontSize: '12px', color: '#777', marginLeft: '8px' }}>
                          {item.created_at} | {item.user_name}
                        </span>
                      </div>
                    </div>
                  </div>
                }
                contentStyle={{
                  borderBottom: '1px solid #e5e5e5',
                  background: '#fafafa',
                  padding: '6px',
                }}
              />
            ))}
        </TreeItem>

        {/* REVIEW */}
        <TreeItem
          content={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>{t('caretree.review')}</span>
              <AddItemButton
                label={`Lisää: ${t('caretree.review')}`}
                onClick={() => {
                  setDescription('');
                  setSelectedType('review');
                }}
              />
            </div>
          }
          contentStyle={{
            fontWeight: 700,
            fontSize: '18px',
            marginLeft: '40px',
            borderBottom: '1px solid #e5e5e5',
          }}
        >
          {data.planItems
            .filter((item) => item.type === 'review')
            .map((item) => (
              <TreeItem
                key={item.id}
                content={
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '40px' }}>
                    <Dot size={18} />
                    <div>
                      <div style={{ fontSize: '14px', color: '#444' }}>
                        {item.description}
                        <span style={{ fontSize: '12px', color: '#777', marginLeft: '8px' }}>
                          {item.created_at} | {item.user_name}
                        </span>
                      </div>
                    </div>
                  </div>
                }
                contentStyle={{
                  borderBottom: '1px solid #e5e5e5',
                  background: '#fafafa',
                  padding: '6px',
                }}
              />
            ))}
        </TreeItem>
      </Tree>

      {selectedType !== null && (
        <ServerGridEditDialog
          formComponent={
            <>
              <DescriptionForm description={description} onDescriptionChange={setDescription} />
              {saveError && <p role="alert">{saveError}</p>}
            </>
          }
          onCancel={() => {
            if (!isSaving) {
              closeDialog();
            }
          }}
          onSave={saveDescription}
          labels={{
            title: t('grid.dialog.add'),
            cancel: t('grid.dialog.cancel'),
            save: t('grid.dialog.save'),
            close: t('grid.dialog.close'),
          }}
        />
      )}
    </>
  );
}
