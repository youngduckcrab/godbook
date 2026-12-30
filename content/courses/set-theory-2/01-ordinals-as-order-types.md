---
title: 순서형으로 본 서수
summary: 집합 X 의 부분집합 위의 정렬의 순서형을 X 의 서수로 정하고, 집합을 키울 때 서수가 어떻게 옮겨지는지, 다음 서수와 극한 서수와 상한, 유한 서수와 ω, 가산 서수 전체의 집합, 정규함수를 다룬다. 끝으로 서수들의 상한이 언제 같은 집합의 서수 안에 있는지와, 가장 긴 정렬집합이 없다는 것을 증명한다.
concepts:
  - order-type-in-a-hartogs-set
  - nested-hartogs-sets
  - successor-limit-and-supremum-of-ordinals
  - finite-ordinals-and-omega
  - countable-ordinals
  - normal-functions-on-well-ordered-sets
  - supremum-of-represented-ordinals
  - no-longest-well-ordered-set
---

집합론 기초 강의의 하르톡스 정리는 집합 $X$의 부분집합 위의 정렬들을 순서동형인 것끼리 묶어 정렬집합 $H(X)$를 만들었습니다. 거기서 $H(X)$는 $X$로 단사로 들어가지 못하는 정렬집합을 하나 얻으려는 도구였습니다. 이 단원은 $H(X)$의 원소를 주인공으로 삼습니다. 원소 하나하나가 정렬의 모양이고, 이것을 서수라고 부릅니다.

[[order-type-in-a-hartogs-set|순서형과 서수]]는 $X$로 단사로 들어가는 정렬집합마다 $X$의 서수 하나를 순서형으로 짝짓습니다. 순서형이 같다는 것은 순서동형이라는 것이고, 순서형이 작다는 것은 짧다는 것입니다. 서수 $\alpha$ 앞에 선 서수들의 모양이 바로 $\alpha$라는 사실이 이 단원의 계산에서 거듭 쓰입니다. 이 강의의 서수에는 늘 집합 $X$가 붙어 다니는데, [[nested-hartogs-sets|집합을 키울 때의 서수]]는 $X$를 더 큰 $Y$로 바꾸어도 $X$의 서수들이 $H(Y)$의 앞부분에 순서 그대로 놓인다는 것을 보입니다. 그래서 집합을 바꿀 때마다 서수를 새로 세지 않아도 됩니다.

[[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]은 서수를 세 종류로 나눕니다. $0$, 바로 앞 서수가 있는 다음 서수, 바로 앞 서수가 없는 극한 서수입니다. $X$가 무한집합이면 $X$의 서수에 끝이 없다는 것도 여기서 증명합니다. [[finite-ordinals-and-omega|유한 서수와 ω]]는 이 줄의 처음 부분을 봅니다. 유한 서수는 원소의 개수와 같은 것이고, 그 바로 뒤에 서는 $\omega$가 자연수를 크기순으로 세운 모양입니다. [[countable-ordinals|가산 서수 전체의 집합]]은 $X = \mathbb{N}$인 경우입니다. $H(\mathbb{N})$은 비가산이지만 그 안의 어느 서수 앞에도 서수가 가산 개뿐이고, 이 두 성질이 $H(\mathbb{N})$의 모양을 정합니다.

[[normal-functions-on-well-ordered-sets|정규함수]]는 정렬집합 사이의 함수 가운데 극한에서 새로 뛰지 않는 것입니다. 이런 함수는 상한을 상한으로 옮기고, 값이 주어진 원소를 넘기 직전의 자리를 하나로 정해 줍니다.

마지막 두 항목은 $H(X)$ 안에서 할 수 있는 일의 끝을 살핍니다. [[supremum-of-represented-ordinals|대표가 주어진 서수들의 상한]]은 서수마다 그 모양의 정렬이 함수로 주어져 있으면 정렬들을 이어 붙여 상계를 만들 수 있다는 것입니다. 정렬이 주어지지 않고 서수만 주어진 경우는 다루지 않습니다. [[no-longest-well-ordered-set|가장 긴 정렬집합은 없다]]는 어떤 정렬집합보다도 긴 정렬집합이 있다는 것을 보이고, 서수가 모자랄 때 집합을 어떻게 키우면 되는지를 알려 줍니다.
