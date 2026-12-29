---
title: 분수환과 국소환
summary: 분모로 허락할 원소를 정해 분수환과 분수가군을 만들고, 그것이 부분가군과 아이디얼, 소 아이디얼을 어떻게 옮기는지 알아본다. 소 아이디얼 하나의 바깥을 분모로 삼아 국소환을 얻고, 유한생성 가군의 최소 생성계와 극대 아이디얼마다 확인하는 방법을 증명한다.
concepts:
  - ring-of-fractions
  - universal-property-of-the-ring-of-fractions
  - module-of-fractions
  - exactness-of-fractions
  - ideals-of-a-ring-of-fractions
  - local-ring
  - minimal-generators-over-a-local-ring
  - local-global-principle-for-modules
---

환론 2 강의에서는 정역의 $0$이 아닌 원소를 모두 분모로 허락해 [[field-of-fractions|분수체]]를 만들었습니다. 이 단원은 두 가지를 바꿉니다. 분모로 허락할 원소를 골라서 정하고, 환에 영인자가 있어도 분수를 만듭니다. [[ring-of-fractions|분수환]] $S^{-1}R$은 곱셈에 닫힌 집합 $S$의 원소를 가역원으로 만든 환입니다. 영인자가 있으면 어떤 원소는 $0$이 되므로, 분수가 같다는 것을 정하는 관계에 $S$의 원소 하나가 더 들어갑니다.

이렇게 만든 환을 다룰 때 원소의 계산만으로는 불편합니다. [[universal-property-of-the-ring-of-fractions|분수환의 보편 성질]]은 $S$의 원소를 가역원으로 보내는 준동형이 분수환까지 한 가지로 뻗는다는 것이고, 여러 분수환이 서로 동형임을 보이는 도구입니다. 가군의 원소를 분자로 쓴 것이 [[module-of-fractions|분수가군]]입니다. [[exactness-of-fractions|부분가군과 몫가군, 핵과 상]]이 분수로 그대로 옮겨진다는 것이 이 단원의 계산을 떠받칩니다.

이것을 환 자신에 쓰면 [[ideals-of-a-ring-of-fractions|분수환의 아이디얼]]을 모두 알 수 있습니다. 소 아이디얼은 $S$와 만나지 않는 것만 살아남고 그 포함관계는 바뀌지 않습니다. 특히 소 아이디얼 $P$의 바깥을 분모로 하면 $P$에 포함된 소 아이디얼만 남고, 가역원이 아닌 원소가 한 아이디얼을 이루는 [[local-ring|국소환]]이 됩니다.

국소환은 앞 단원의 [[nakayama-lemma|나카야마 보조정리]]가 가장 잘 듣는 곳입니다. [[minimal-generators-over-a-local-ring|국소환 위의 최소 생성계]]에서는 유한생성 가군의 생성원을 고르는 문제가 잉여체 위의 벡터공간의 기저를 고르는 문제로 바뀝니다. 마지막으로 [[local-global-principle-for-modules|극대 아이디얼마다 확인하기]]는 국소환에서 얻은 답을 처음의 환으로 되돌려 모으는 방법입니다. 여기서 진아이디얼을 품는 극대 아이디얼이 필요하므로 환이 [[maximal-condition-on-submodules|극대 조건]]을 갖는다고 가정합니다.
