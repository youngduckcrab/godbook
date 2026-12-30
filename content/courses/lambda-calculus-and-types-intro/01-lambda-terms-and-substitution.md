---
title: 람다 항과 대입
summary: 묶인 변수의 자리를 수로 적는 람다 항을 정하고, 모든 변수에 한꺼번에 넣는 대입과 그 합성 법칙을 증명한다. 그 위에 이름을 쓰는 추상화와 대입을 얹어, 책의 이름 있는 항을 알파 동치로 묶은 것과 같은 대상임을 보인다.
concepts:
  - lambda-term
  - renaming-and-simultaneous-substitution
  - composition-of-substitutions
  - free-variables-of-a-lambda-term
  - named-abstraction
  - substitution-lemma-for-lambda-terms
  - alpha-equivalence-of-named-terms
---

함수 $\lambda x.M$에 $N$을 주면 "$M$의 $x$ 자리에 $N$을 넣은 것"이 나옵니다. 이 한 문장이 람다 계산의 전부인데, "넣는다"를 정확히 하는 일이 생각보다 까다롭습니다. $\lambda x.y$의 $y$ 자리에 글자 $x$를 그대로 넣으면, 바깥을 가리키던 변수가 안쪽 $\lambda$에 붙잡혀 다른 함수가 됩니다. 이 단원은 그런 사고가 나지 않도록 항과 대입을 정합니다.

방법은 이름을 버리는 것입니다. [[lambda-term|람다 항]]은 묶인 변수를 "몇 겹 바깥의 $\lambda$인가"로 적습니다. 그러면 $\lambda x.x$와 $\lambda y.y$가 처음부터 같은 기호열 $\lambda v_0$이 되고, 넣은 항이 $\lambda$를 지날 때 번호를 하나 밀어 올리면 붙잡힘이 생기지 않습니다. [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]이 그 계산을 모든 변수에 한꺼번에 하는 꼴로 정합니다.

이 단원에서 가장 많이 쓰일 결과는 [[composition-of-substitutions|대입의 합성]]입니다. 두 번 대입한 것을 한 번의 대입으로 바꾸어 주므로, 항에 관한 등식이 변수마다 값을 견주는 일로 바뀝니다. 증명은 추상화의 경우에서 함수의 등식 하나를 확인하는 일의 되풀이입니다. 처음 읽을 때는 (5)까지의 순서를 따라가고 (6)과 (7)은 그 쓰임을 보는 것으로 읽으면 됩니다. [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]는 대입이 실제로 읽는 번호가 무엇인지 말해 줍니다.

이제 이름을 다시 가져옵니다. [[named-abstraction|이름 있는 추상화]]는 $\lambda x.M$을 드브라윈 항을 만드는 연산으로 정합니다. 여기서 두 가지 대입을 구별해야 합니다. $M[N]$은 $\lambda$ 하나를 걷어 내며 넣는 것이라 나머지 번호가 내려가고, $M[N/x]$는 $x$ 자리에만 넣고 나머지를 그대로 둡니다. 둘은 $\lambda x.M = \lambda P$일 때 $P[N] = M[N/x]$로 이어집니다. [[substitution-lemma-for-lambda-terms|람다 항의 대입 보조정리]]는 이름을 쓰는 대입이 책의 규칙을 그대로 따른다는 것과, 두 변수에 넣는 순서를 바꾸는 법을 보입니다.

마지막으로 [[alpha-equivalence-of-named-terms|이름 있는 항과 알파 동치]]는 책의 방식과 견줍니다. 이름을 적은 기호열을 "묶인 변수의 이름만 다르다"는 관계로 묶으면 이 단원의 람다 항과 하나씩 대응합니다. 그래서 책에서 "알파 동치인 항은 같다고 본다"고 하는 것이 여기서는 그냥 같음입니다. 이 항목의 관계 $\equiv_\alpha$와 이름 있는 항은 이 비교에만 쓰므로, 급하면 진술만 읽고 넘어가도 됩니다.
