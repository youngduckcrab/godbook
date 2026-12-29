---
title: 바일의 완전 가약성
summary: 반단순 리 대수의 유한차원 표현이 기약 표현으로 완전히 나뉜다는 바일의 정리를 카시미르 사상으로 증명한다. 그 결과로 sl₂(ℂ) 의 모든 표현을 고윳값만으로 분해하고, 추상 조르당 분해가 모든 표현에서 선형사상의 조르당 분해와 맞는다는 것을 얻는다.
concepts:
  - constructions-of-lie-algebra-representations
  - schur-lemma-for-lie-algebra-representations
  - casimir-map-of-a-representation
  - weyl-complete-reducibility-theorem
  - decomposition-of-sl2-representations
  - jordan-decomposition-in-representations
---

앞 단원에서 반단순 리 대수를 단순 아이디얼로 나누었습니다. 이 단원에서는 리 대수가 아니라 그 표현을 나눕니다. 리 대수가 벡터공간에 작용하는 방법이 표현이고, 불변 부분공간이 그 조각입니다. 조각 하나를 찾았을 때 나머지도 불변인 조각으로 떼어 낼 수 있을까요? 일반적인 리 대수에서는 그렇지 않지만, 반단순이면 언제나 됩니다. 이것이 이 단원의 중심인 바일의 정리입니다.

먼저 [[constructions-of-lie-algebra-representations|표현의 몫, 직합, 쌍대]]에서 표현으로 새 표현을 만드는 방법을 모읍니다. 유한군의 표현에서 본 것과 이름이 같지만 식이 조금씩 다르니 견주어 보세요. 특히 선형사상의 공간이 다시 표현이 되고, 그 불변 벡터가 바로 얽힘 사상이라는 것을 기억해 두면 좋습니다. [[schur-lemma-for-lie-algebra-representations|리 대수의 표현의 슈어 보조정리]]는 기약 표현 사이의 얽힘 사상이 거의 없다고 말합니다. 그 덤으로 단순 리 대수의 불변 형식은 킬링 형식의 상수배뿐임을 알게 됩니다.

바일의 정리를 증명하는 도구가 [[casimir-map-of-a-representation|표현의 카시미르 사상]]입니다. 카르탕 판정법에서 얻은 비퇴화 형식으로 기저와 그 짝을 만들고, 둘씩 합성해 더합니다. 이렇게 만든 사상은 표현의 모든 값과 교환하면서, 자명한 표현과 그렇지 않은 기약 표현을 가려냅니다.

[[weyl-complete-reducibility-theorem|바일의 완전 가약성 정리]]의 증명은 두 단계입니다. 몫이 $1$차원인 경우를 카시미르 사상으로 풀고, 일반적인 경우를 선형사상의 공간으로 옮겨 앞의 경우로 바꿉니다. 처음 읽을 때는 1단계의 (나)와 2단계의 두 공간 $E$, $E_0$에 주목하세요. 나머지는 귀납법의 정리입니다.

남은 두 항목은 이 정리를 쓰는 자리입니다. [[decomposition-of-sl2-representations|sl₂(ℂ)의 표현의 분해]]에서는 $H$의 고윳값을 세는 것만으로 표현이 완전히 정해집니다. 다른 리 대수 안에서 $\mathfrak{sl}_2(\mathbb{C})$를 찾아 그 작용을 볼 때마다 이 셈을 쓸 수 있습니다. 마지막 [[jordan-decomposition-in-representations|표현에서의 조르당 분해]]는 원소가 대각화 가능한지 멱영인지가 표현을 어떻게 잡느냐에 달려 있지 않음을 보입니다. 행렬로 된 리 대수에서는 행렬 자체만 보고 판정해도 됩니다.
