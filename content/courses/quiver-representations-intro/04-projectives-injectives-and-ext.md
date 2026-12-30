---
title: 사영·단사 표현과 Ext
summary: 꼭짓점마다 사상을 벡터 하나로 정하게 해 주는 사영표현과 단사표현을 만들고, 표현의 확대를 재는 Ext¹을 화살표마다의 선형사상으로 정한다. Hom과 Ext¹의 차원의 차가 차원벡터만으로 정해진다는 것과 여섯 항 완전열을 보이고, 사영표현의 부분표현이 사영표현임을 얻는다.
concepts:
  - projective-representations-of-a-quiver
  - injective-representations-of-a-quiver
  - first-extension-space-of-representations
  - euler-form-as-hom-minus-ext
  - six-term-exact-sequence-of-ext
  - subrepresentations-of-projectives-are-projective
---

앞 단원에서 유한차원 표현이 직기약 표현의 직합으로 나뉜다는 것을 보았습니다. 이 단원은 반대쪽의 물음에서 시작합니다. 작은 표현을 이어 붙여 큰 표현을 만들 때, 나란히 놓는 것 말고 다른 방법이 얼마나 있을까요?

먼저 다루기 쉬운 표현을 마련합니다. [[projective-representations-of-a-quiver|퀴버의 사영표현]]은 꼭짓점 $i$에서 시작하는 경로를 기저로 하는 표현 $\mathsf{P}_i$를 만듭니다. $\mathsf{P}_i$에서 나가는 사상은 $i$의 벡터 하나로 정해지고, 그래서 전사를 따라 언제나 올라갑니다. 화살표를 뒤집고 쌍대공간을 취하면 [[injective-representations-of-a-quiver|퀴버의 단사표현]]이 됩니다. $i$로 들어가는 경로가 기저이고, 들어오는 사상이 $i$의 범함수 하나로 정해집니다. 비순환 퀴버에서는 이 두 갈래의 표현이 꼭짓점마다 하나씩이고, 다른 사영표현과 단사표현은 이들의 직합입니다.

이어 붙이는 방법을 재는 것이 [[first-extension-space-of-representations|확대와 Ext¹]]입니다. 꼭짓점마다의 선형사상 묶음을 화살표마다의 선형사상 묶음으로 보내는 사상 하나를 만들면, 핵은 사상의 공간이고 여핵이 $\operatorname{Ext}^1_Q$입니다. 확대가 갈라지는 것은 그 류가 $0$인 것과 같고, 꼭짓점의 단순표현 사이에서는 $\operatorname{Ext}^1_Q$의 차원이 화살표의 개수입니다. 가군 2의 [[extensions-of-modules|가군의 확대와 Ext¹]]을 읽었다면 견주어 볼 수 있지만, 여기의 정의는 표현 둘과 화살표만으로 처음부터 만듭니다.

한 사상의 핵과 여핵이므로 차원의 차는 양쪽 공간의 차원의 차와 같습니다. [[euler-form-as-hom-minus-ext|Hom 과 Ext¹ 의 차원의 차]]는 이것을 차원벡터의 식으로 적습니다. 표현의 행렬이 무엇이든 값이 같다는 점이 중요하고, 다음 단원은 이 식을 정수 벡터의 형식으로 따로 떼어 살핍니다.

[[six-term-exact-sequence-of-ext|여섯 항 완전열]]은 짧은 완전열에서 사상이 올라가지 않는 까닭을 $\operatorname{Ext}^1_Q$가 이어받는 모양을 보여 줍니다. 퀴버의 표현에서는 이 열이 전사로 끝나고, 그 전사에서 [[subrepresentations-of-projectives-are-projective|사영표현의 부분표현은 사영표현이다]]가 바로 나옵니다. 같은 항목에서 꼭짓점의 단순표현을 사영표현 둘로 푸는 완전열과, 사영표현을 차원벡터만으로 알아보는 식도 얻습니다.
