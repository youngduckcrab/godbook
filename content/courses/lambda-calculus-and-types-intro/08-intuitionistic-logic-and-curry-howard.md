---
title: 직관주의 명제 논리와 커리–하워드 대응
summary: 명제 논리의 자연연역에서 고전 귀류 규칙을 뺀 직관주의 자연연역을 정의하고, 부정에 관해 남는 법칙을 모은다. 배중률, 이중부정 제거, 퍼스의 법칙 가운데 어느 하나를 더해도 고전 논리가 된다는 것과, 이 셋이 직관주의로는 도출되지 않는다는 것을 논리합 성질로 증명한다. 글리벤코의 정리로 고전 논리의 도출을 이중부정이 붙은 직관주의의 도출로 바꾼다. 규칙마다 상수를 하나씩 둔 람다 항으로 직관주의의 도출을 나타내는 커리–하워드 대응을 증명하고, 항의 축약을 증명의 돌아가는 길을 줄이는 일로 읽는다.
concepts:
  - intuitionistic-natural-deduction
  - intuitionistic-laws-of-negation
  - classical-principles-over-intuitionistic-logic
  - disjunction-property-of-intuitionistic-logic
  - glivenko-theorem-for-propositional-logic
  - curry-howard-correspondence
  - reduction-of-proof-terms
---

이 단원은 수리논리 입문의 [[natural-deduction-propositional|명제 논리의 자연연역]]과 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]을 바탕으로 합니다. 논리식과 규칙의 꼴은 그 강의의 것을 그대로 씁니다. 람다 항은 단원의 끝에서 다시 나옵니다. 7단원의 [[simply-typed-lambda-terms|단순 유형]]에서 유형을 처음부터 논리식으로 두었으므로, 두 이야기를 바로 이을 수 있습니다.

[[intuitionistic-natural-deduction|직관주의 자연연역]]은 자연연역의 규칙에서 부정을 가정해 거짓에 이르면 원래 논리식을 적어도 된다는 고전 귀류 규칙을 뺀 것입니다. 남은 아홉 꼴로 도출된다는 것을 $\vdash_{\mathrm i}$로 씁니다. 가정을 늘리거나 이어 붙이는 성질과 연역 정리는 그대로 남고, 명제 변수 자리에 다른 논리식을 넣어도 도출이 유지됩니다.

규칙 하나를 빼면 무엇이 남는지를 [[intuitionistic-laws-of-negation|부정의 법칙]]에서 살핍니다. $A$에서 $\neg\neg A$로 가는 길은 있고, 부정 기호가 셋 겹치면 하나로 줄일 수 있습니다. 결론이 부정이면 $\neg\neg A$를 $A$처럼 써도 된다는 사실이 뒤의 증명에 거듭 쓰입니다.

[[classical-principles-over-intuitionistic-logic|배중률, 이중부정 제거, 퍼스의 법칙]]은 빠진 것을 채우는 세 가지 방법입니다. 어느 꼴이든 모든 논리식에 대해 가정으로 더하면 고전 논리의 도출이 모두 돌아옵니다. 그러면 이 셋은 직관주의로 도출되지 않아야 합니다. [[disjunction-property-of-intuitionistic-logic|논리합 성질]]이 그것을 증명합니다. 가정 없이 $A \lor B$가 도출되면 $A$나 $B$가 도출되는데, 명제 변수 $p$에서는 $p$도 $\neg p$도 도출되지 않기 때문입니다.

두 논리가 다르다는 것을 알았으니 얼마나 다른지를 묻습니다. [[glivenko-theorem-for-propositional-logic|글리벤코의 정리]]의 답은 이중부정 하나만큼입니다. 고전 논리로 $A$가 도출되는 것과 직관주의로 $\neg\neg A$가 도출되는 것이 같습니다. 그래서 결론이 부정인 논리식에서는 두 논리가 구별되지 않습니다.

이제 논리를 람다 항으로 읽습니다. 유형을 붙이는 규칙에서 항을 지우면 조건문을 넣고 빼는 규칙이 남습니다. 나머지 연결사의 규칙에는 상수를 하나씩 두고 전제에서 결론으로 가는 함수의 유형을 줍니다. [[curry-howard-correspondence|커리–하워드 대응]]은 가정에서 논리식이 직관주의로 도출되는 것과, 그 가정을 맥락으로 하여 그 논리식을 유형으로 갖는 항이 있는 것이 같다는 정리입니다. 가정은 집합이고 맥락은 순서와 되풀이가 있는 기호열이어서, 둘을 오가는 방법도 함께 정합니다. 논리합 성질로 얻은 결과는 배중률을 유형으로 갖는 닫힌 증명 항이 없다는 말이 됩니다.

항에는 축약이 있습니다. [[reduction-of-proof-terms|증명 항의 축약]]은 연결사를 넣자마자 빼는 자리를 줄이는 것이고, 조건문에서는 이것이 베타 축약입니다. 줄여도 결론은 그대로이고 쓰는 가정은 늘지 않습니다. 7단원의 강정규화는 상수에 유형을 어떻게 주어도 성립하므로 증명 항의 베타 축약에도 그대로 쓸 수 있습니다.
