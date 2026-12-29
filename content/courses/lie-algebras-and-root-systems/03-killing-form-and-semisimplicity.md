---
title: 킬링 형식과 반단순성
summary: 딸림 표현의 대각합으로 킬링 형식을 만들고, 복소 선형사상의 조르당–슈발레 분해를 써서 가해성과 반단순성의 카르탕 판정법을 증명한다. 그 결과로 반단순 리 대수를 단순 아이디얼로 나누고, 모든 미분이 내부 미분임과 추상 조르당 분해를 얻는다.
concepts:
  - invariant-forms-and-the-killing-form
  - commuting-diagonalizable-maps-over-c
  - jordan-chevalley-decomposition-over-c
  - trace-lemma-for-solvability
  - cartan-criterion-for-solvability
  - semisimple-iff-killing-form-nondegenerate
  - decomposition-into-simple-ideals
  - derivations-and-jordan-decomposition-in-semisimple-lie-algebras
---

앞 단원에서 반단순 리 대수를 "가해 아이디얼이 $\{0\}$뿐인 리 대수"로 정의했습니다. 없다는 것으로 정한 말이라 다루기가 까다롭습니다. 이 단원에서는 이 성질을 계산할 수 있는 것으로 바꿉니다. 도구는 원소 두 개에 수 하나를 붙이는 [[invariant-forms-and-the-killing-form|킬링 형식]]입니다. $\operatorname{ad}(x)$와 $\operatorname{ad}(y)$를 합성해 대각합을 취하면 됩니다. 이 형식은 괄호와 잘 어울려서, 아이디얼에 수직인 것들이 다시 아이디얼이 됩니다.

목표는 두 문장입니다. 가해인 것은 $[L, L]$이 킬링 형식에 관하여 전체와 직교하는 것이고, 반단순인 것은 킬링 형식이 비퇴화인 것입니다. 여기까지 가려면 선형대수를 조금 보태야 합니다.

[[commuting-diagonalizable-maps-over-c|교환하는 대각화 가능 사상]]에서는 여러 사상을 한꺼번에 대각화하는 법을 배웁니다. 고윳값의 자리에 선형 범함수가 들어서는 것을 눈여겨보세요. 이어지는 [[jordan-chevalley-decomposition-over-c|조르당–슈발레 분해]]는 복소 선형사상을 대각화 가능한 부분과 멱영인 부분으로 나눕니다. 두 부분이 처음 사상의 상수항 없는 다항식이라는 점이 뒤에서 결정적으로 쓰입니다.

이 단원에서 가장 어려운 증명은 [[trace-lemma-for-solvability|대각합으로 보는 가해성의 보조정리]]입니다. 대각합이 $0$이라는 정보만으로 고윳값이 모두 $0$임을 끌어내야 하는데, 복소수의 제곱은 더해서 $0$이 될 수 있어 곧바로는 안 됩니다. 그래서 복소수를 유리수 위의 벡터공간으로 보고 고윳값을 유리수로 바꾸는 꾀를 씁니다. 처음 읽을 때는 이 증명을 건너뛰고 진술만 받아도 뒤를 읽는 데 지장이 없습니다.

이 보조정리를 딸림 표현에 쓰면 [[cartan-criterion-for-solvability|가해성의 카르탕 판정법]]이고, 거기서 [[semisimple-iff-killing-form-nondegenerate|반단순성의 카르탕 판정법]]이 짧게 따라 나옵니다. 이제 반단순인지는 행렬식 하나로 알 수 있습니다.

나머지 두 항목은 그 열매입니다. [[decomposition-into-simple-ideals|단순 아이디얼로의 분해]]는 반단순 리 대수가 단순 리 대수를 나란히 놓은 것이고 그 조각이 하나로 정해진다고 말합니다. 마지막 항목 [[derivations-and-jordan-decomposition-in-semisimple-lie-algebras|반단순 리 대수의 미분과 조르당 분해]]는 행렬이 아닌 추상적인 원소에도 대각화 가능한 부분과 멱영인 부분이 있음을 보입니다. 원소를 하나씩 살펴 반단순 리 대수의 속을 들여다볼 때 쓰는 말이 여기서 마련됩니다.
