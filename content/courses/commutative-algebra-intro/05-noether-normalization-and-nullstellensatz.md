---
title: 뇌터 정규화와 영점정리
summary: 체 위의 유한생성 가환 대수를 다항식환 위의 유한 확대로 만드는 뇌터 정규화를 증명한다. 여기서 자리스키의 보조정리를 얻고, 그것으로 아무 체 위에서나 성립하는 약한 영점정리와 강한 영점정리를 보인다.
concepts:
  - finitely-generated-algebra
  - nagata-change-of-variables
  - noether-normalization
  - zariski-lemma
  - weak-nullstellensatz-over-an-arbitrary-field
  - strong-nullstellensatz-over-an-arbitrary-field
  - nullstellensatz-over-non-closed-fields-examples
---

다항식 몇 개로 정한 도형의 성질은 다항식환을 그 식들이 생성한 아이디얼로 나눈 환에 담깁니다. 이 단원은 그런 환을 다룹니다. [[finitely-generated-algebra|가환환 위의 유한생성 대수]]에서 말을 정하고, 유한 개의 원소로 생성되는 가환 대수가 다항식환의 몫환과 같은 것임을 확인합니다. 체 위에서는 이런 환이 모두 극대 조건을 가지므로 앞 단원들의 정리를 그대로 쓸 수 있습니다.

이런 환을 이해하는 방법은 잘 아는 환과 견주는 것입니다. 견줄 상대는 다항식환이고, 잇는 다리는 앞 단원의 유한 확대입니다. [[nagata-change-of-variables|거듭제곱을 더해 모닉으로 만들기]]는 관계식 하나를 한 부정원에 대하여 모닉이 되도록 좌표를 바꿉니다. 일차식으로 좌표를 바꾸는 방법은 체의 원소가 적으면 통하지 않을 수 있지만, 거듭제곱을 더하는 방법은 유한체에서도 통합니다. 이것을 되풀이하면 [[noether-normalization|뇌터 정규화]]를 얻습니다. 체 위의 유한생성 가환 대수는 모두 어떤 다항식환 위의 유한 확대입니다.

첫째 쓰임이 [[zariski-lemma|자리스키의 보조정리]]입니다. 체 위의 유한생성 가환 대수가 체이면 유한 확대체일 수밖에 없습니다. 정역의 정수적 확대에서 위가 체이면 아래도 체이고, 부정원이 있는 다항식환은 체가 아니기 때문입니다. 이 보조정리는 극대 아이디얼의 역상이 극대 아이디얼이라는, 보통의 환에서는 거짓인 성질을 줍니다.

그 뒤로는 영점정리가 짧게 나옵니다. [[weak-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 약한 영점정리]]는 다항식환의 극대 아이디얼이 유한 확대체의 점에서 온다는 것과, 진아이디얼이 그런 점을 영점으로 갖는다는 것을 말합니다. [[strong-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 강한 영점정리]]는 근기가 극대 아이디얼의 교집합임을 보입니다. 분수환을 만들어 그 극대 아이디얼을 끌어오는 것이 증명의 전부입니다. 그뢰브너 기저 강의에서 복소수체 위에서 증명한 두 정리를 아무 체로 넓힌 것이며, 증명의 방법도 다릅니다.

끝으로 [[nullstellensatz-over-non-closed-fields-examples|대수적으로 닫히지 않은 체의 영점정리 예]]에서 실수체와 원소가 둘인 체를 봅니다. 실수 계수의 다항식은 복소수 점과 그 켤레를 구별하지 못하므로 실수가 아닌 좌표를 갖는 점은 둘씩 같은 극대 아이디얼을 줍니다. 영점을 원래의 체 안에서만 찾으면 근기를 놓친다는 것도 셈으로 확인합니다.
