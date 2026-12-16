---
title: 명제 논리의 자연연역과 건전성
summary: 명제 논리의 자연연역을 판단(가정의 유한집합과 결론의 쌍)에 대해 닫힌 가장 작은 집합으로 정의하고, 논리식의 집합에서의 도출 가능성과 무모순을 정한다. 도출 가능성의 반사·단조·추이, 유한성, 규칙의 도출 가능성 판과 연역 정리를 증명하고, 연결사마다 자주 쓰는 도출과 무모순과 도출 가능성의 관계를 모은다. 끝으로 도출되는 것은 논리적 귀결이라는 건전성 정리를 증명하고, 만족가능한 집합이 무모순이라는 것을 이끈다.
concepts:
  - natural-deduction-propositional
  - derivability-and-consistency
  - structural-properties-of-derivability
  - basic-derivations-propositional
  - consistency-and-derivability
  - soundness-of-propositional-natural-deduction
  - satisfiable-implies-consistent-propositional
---

1단원에서 논리식을 기호열의 집합으로 정했습니다. 이 단원은 논리식에서 논리식을 끌어내는 "증명"을 같은 방법, 곧 규칙에 대해 닫힌 가장 작은 집합으로 정의합니다. 자연연역과 도출 가능성의 정의와 그 성질은 2단원의 참·거짓의 의미를 쓰지 않고, 단원의 마지막 두 항목에서 두 쪽을 잇습니다.

[[natural-deduction-propositional|명제 논리의 자연연역]]의 기본 단위는 **판단** $(\Gamma_0, A)$입니다. "가정의 유한집합 $\Gamma_0$에서 결론 $A$를 끌어냈다"는 기록이고, 공리 $(\{A\}, A)$에서 출발해 연결사마다의 도입 규칙과 제거 규칙, 그리고 $\bot$에 관한 두 규칙을 써서 얻은 판단 전체가 $\mathrm{Der}$입니다. 조건문 도입이나 부정 도입처럼 가정을 버리는 규칙은 맥락에서 그 논리식을 빼는 것으로 적습니다. $\mathrm{Der}$에 대한 귀납은 1단원의 닫힘에 대한 귀납 그대로이고, 판단이 $\mathrm{Der}$의 원소라는 것은 그것으로 끝나는 도출(판단의 목록)이 있다는 것과 같습니다.

[[derivability-and-consistency|도출 가능성, 정리, 무모순]]은 판단에서 논리식의 집합으로 옮겨 갑니다. 무한집합일 수도 있는 $\Gamma$에서 $A$가 도출된다($\Gamma \vdash A$)는 것은 $\Gamma$의 어떤 유한 부분집합을 맥락으로 하는 판단 $(\Gamma_0, A)$가 $\mathrm{Der}$에 있다는 것입니다. 빈 맥락에서 도출되는 논리식이 정리이고, $\bot$이 도출되는 집합이 모순인 집합입니다.

[[structural-properties-of-derivability|도출 가능성의 구조적 성질]]은 $\vdash$가 반사·단조·추이를 가진다는 것, $\Gamma \vdash A$가 유한 부분집합에서의 도출로 정해진다는 것, 그리고 자연연역의 규칙이 $\vdash$에 대해서도 그대로 성립한다는 것을 증명합니다. 마지막 것 덕분에 이 뒤로는 판단의 맥락을 정확히 적지 않고 $\vdash$만으로 논증할 수 있습니다. 가정 $A$를 더해 $B$가 도출되는 것과 $(A \to B)$가 도출되는 것이 같다는 연역 정리도 여기서 나옵니다.

[[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]은 그 방법으로 연결사마다의 기본 도출을 모읍니다. 논리곱의 분해, 전건 긍정, 이중 부정, 배중률 $\vdash (A \lor \neg A)$ 같은 것들이고, 이 항목의 증명에서 고전 귀류 규칙을 쓰는 것은 이중 부정의 제거와 배중률뿐입니다.

[[consistency-and-derivability|무모순과 도출 가능성의 관계]]는 귀류법을 도출 가능성으로 옮깁니다. 모순인 집합은 모든 논리식을 도출하고, $\Gamma \vdash A$는 $\Gamma \cup \{\neg A\}$가 모순인 것과 같으며, 무모순인 집합에는 $A$와 $\neg A$ 가운데 적어도 하나를 더해도 무모순으로 남습니다.

[[soundness-of-propositional-natural-deduction|명제 논리의 건전성 정리]]가 여기서 2단원과 만납니다. $\mathrm{Der}$에 대한 귀납으로 규칙 열 가지가 저마다 논리적 귀결을 지킨다는 것을 확인하면, $\Gamma \vdash A$일 때 $\Gamma \models A$이고 정리는 모두 항진식입니다. 대우로 읽으면, $\Gamma$를 만족하고 $A$를 만족하지 않는 할당 하나가 $\Gamma \nvdash A$의 증거가 됩니다.

[[satisfiable-implies-consistent-propositional|만족가능한 집합은 무모순이다]]는 그 대우를 무모순에 쓴 것입니다. 만족가능한 집합에서는 $\bot$이 도출되지 않으므로, 공집합이나 $\{p_1\}$처럼 할당 하나로 만족되는 집합은 무모순입니다. 무모순인 집합이 거꾸로 만족가능하다는 것은 도출이 없다는 것에서 할당을 만들어 내야 하는 다른 종류의 주장입니다.
