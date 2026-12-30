---
title: 스콧–커리 정리
title_en: The Scott–Curry Theorem
aliases: [둘째 고정점 정리, 람다 항의 라이스 정리, 베타 동치에 닫힌 집합의 결정 불가능성, Scott-Curry theorem, second fixed point theorem, Scott's theorem on undecidable sets of lambda terms]
kind: theorem
field: logic-foundations
msc: ["03B40", "03D35", "03D10"]
level: undergrad
summary: 모든 항 G 에 대하여 자기 부호의 처치 숫자를 G 에 준 것으로 축약되는 항이 있다. 그래서 베타 동치에 닫혀 있고 비어 있지 않은 두 항의 집합은 부호로 보아 결정가능 집합으로 분리되지 않고, 베타 동치에 닫힌 집합 가운데 부호의 집합이 결정가능한 것은 공집합과 전체뿐이다.
requires: [lambda-term, free-variables-of-a-lambda-term, named-abstraction, beta-reduction, church-rosser-theorem, beta-normal-form, church-numerals, booleans-and-pairs-as-lambda-terms, fixed-point-combinators, lambda-definable-function, primitive-recursive-functions-are-lambda-definable, codes-of-lambda-terms, beta-equality-is-ce, lambda-definable-functions-are-partial-recursive, primitive-recursive-function, primitive-recursive-function-examples, primitive-recursive-relation, decidable-set-and-relation, computable-inseparability-of-q]
proof: full
sources:
  - ref: cslib-lean
    loc: "Cslib/Languages/CombinatoryLogic/Evaluation.lean:281, rice; Cslib/Languages/CombinatoryLogic/Evaluation.lean:312, rice'"
    checked: original
    note: "(5)는 출처가 라이스 정리라 부르는 두 정리를 람다 항으로 옮긴 것이다. 출처의 항은 상수 S, K, I 와 적용만으로 된 조합항이고, 판정하는 항의 값은 참과 거짓의 항으로 축약되는 것으로 적는다. 이 항목은 베타 동치로 적는다. 두 답을 바꾸어 주는 항의 고정점을 잡는 증명의 길은 같다."
  - ref: open-logic-project-text
    loc: "The Fixed-Point Theorem 절, content/computability/computability-theory/fixed-point-thm.tex:104–149; Rice's Theorem 절, content/computability/computability-theory/rice-theorem.tex:23–107; Sentences Provable and Refutable in Q are Computably Inseparable 절, content/incompleteness/theories-computability/inseparability.tex:15–20"
    checked: original
    note: "첫째와 둘째 자리의 두 정리는 부분 계산 가능 함수의 지표에 관한 것이다. (1)은 첫째 정리의 증명에서 지표를 람다 항의 부호로 바꾼 꼴이고, 출처의 diag 자리에 n 을 ap(n, ch(n)) 으로 보내는 함수가 온다. (4)는 둘째 정리에서 같은 부분함수를 계산하는 지표들의 자리에 베타 동치인 항들의 부호를 둔 꼴이다. 출처는 정지 집합을 옮겨 증명하고, 이 항목은 (1)을 쓴다. 셋째 자리는 두 집합이 결정가능 집합으로 분리되지 않는다는 말의 정의이고, (3)의 말과 같은 뜻이다. 예시 '자기 부호를 계산하는 항' 은 출처가 첫째 절에서 드는 자기 자신을 찍는 프로그램(fixed-point-thm.tex:152–179)과 같은 발상이고, 반례 '베타 동치에 닫혀 있지 않은 집합' 은 출처가 둘째 절에서 프로그램의 생김새에 관한 물음과 하는 일에 관한 물음을 나누는 설명(rice-theorem.tex:37–51)과 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 계산 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
[[lambda-term|람다 항]]과 그 집합 $\Lambda$, 순수한 항의 집합 $\Lambda_0$은 람다 항 항목의 것이고, 닫힌 항은 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $\twoheadrightarrow_\beta$, $=_\beta$는 [[beta-reduction|베타 축약]]의 것, 처치 숫자 $\overline{n}$은 [[church-numerals|처치 숫자]]의 것, $\mathsf{T}$, $\mathsf{F}$는 [[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]의 것이다. 항 $M$의 부호 $\#M$과 $\#\mathcal{A} = \{\#M : M \in \mathcal{A}\}$는 [[codes-of-lambda-terms|람다 항의 부호]]의 것이고, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것, "결정가능 집합으로 분리되지 않는다"는 [[computable-inseparability-of-q|결정가능한 분리]]의 것이다. $A$, $B$, $G$, $M$, $N$, $P$, $X$는 항이다.

$\Lambda'$은 다음 네 집합 가운데 하나이다. $\Lambda$, $\Lambda_0$, 닫힌 항 전체의 집합, 닫힌 순수한 항 전체의 집합. $\mathcal{A} \subseteq \Lambda'$이 **$\Lambda'$ 안에서 베타 동치에 닫혀 있다**는 것은 $M \in \mathcal{A}$, $N \in \Lambda'$이고 $M =_\beta N$이면 $N \in \mathcal{A}$라는 것이다.

다음이 성립한다.

1. (둘째 고정점 정리) 모든 항 $G$에 대하여
   $$X \twoheadrightarrow_\beta G\,\overline{\#X}$$
   인 항 $X$가 있다. $G$가 순수한 항이면 $X$를 순수한 항으로, $G$가 닫힌 항이면 $X$를 닫힌 항으로, 둘 다이면 $X$를 닫힌 순수한 항으로 잡을 수 있다.
2. (판정을 어기는 항) $C \subseteq \mathbb{Z}_{\ge 0}$이 결정가능 집합이고 $A, B \in \Lambda'$이면, 다음 가운데 하나를 만족하는 $X \in \Lambda'$이 있다.
   - (i) $\#X \in C$이고 $X \twoheadrightarrow_\beta B$이다.
   - (ii) $\#X \notin C$이고 $X \twoheadrightarrow_\beta A$이다.
3. (분리되지 않는다) $\mathcal{A}, \mathcal{B} \subseteq \Lambda'$이 공집합이 아니고 둘 다 $\Lambda'$ 안에서 베타 동치에 닫혀 있으면, $\#\mathcal{A}$와 $\#\mathcal{B}$는 결정가능 집합으로 분리되지 않는다.
4. (결정가능한 것은 둘뿐이다) $\mathcal{A} \subseteq \Lambda'$이 $\Lambda'$ 안에서 베타 동치에 닫혀 있다고 하자. $\#\mathcal{A}$가 결정가능 집합인 것은 정확히 $\mathcal{A} = \emptyset$이거나 $\mathcal{A} = \Lambda'$일 때이다.
5. (참·거짓으로 답하는 항) $P \in \Lambda'$이고, 모든 $M \in \Lambda'$에서 $PM$이 $\mathsf{T}$나 $\mathsf{F}$와 베타 동치라 하자. 그러면 모든 $M \in \Lambda'$에서 $PM =_\beta \mathsf{T}$이거나, 모든 $M \in \Lambda'$에서 $PM =_\beta \mathsf{F}$이다.
:::

:::english
Lambda terms, their set $\Lambda$ and the set $\Lambda_0$ of pure terms are as in "lambda term"; closed terms are as in "free variables of a lambda term"; $\twoheadrightarrow_\beta$, $=_\beta$ are as in "beta reduction"; the Church numeral $\overline{n}$ is as in "Church numerals"; $\mathsf{T}$, $\mathsf{F}$ are as in "Booleans and pairs as lambda terms". The code $\#M$ of a term $M$ and $\#\mathcal{A} = \{\#M : M \in \mathcal{A}\}$ are as in "codes of lambda terms", decidable sets are as in "decidable sets and relations", and "computably inseparable" is the notion defined through decidable separations. $A$, $B$, $G$, $M$, $N$, $P$, $X$ are terms.

$\Lambda'$ is one of the following four sets: $\Lambda$, $\Lambda_0$, the set of all closed terms, the set of all closed pure terms. A set $\mathcal{A} \subseteq \Lambda'$ is **closed under beta equality within $\Lambda'$** if $N \in \mathcal{A}$ whenever $M \in \mathcal{A}$, $N \in \Lambda'$ and $M =_\beta N$.

The following hold.

1. (Second fixed point theorem) For every term $G$ there is a term $X$ with
   $$X \twoheadrightarrow_\beta G\,\overline{\#X}.$$
   If $G$ is pure, $X$ can be taken pure; if $G$ is closed, $X$ can be taken closed; if $G$ is both, $X$ can be taken closed and pure.
2. (A term that defies a decision) If $C \subseteq \mathbb{Z}_{\ge 0}$ is a decidable set and $A, B \in \Lambda'$, then there is $X \in \Lambda'$ satisfying one of the following.
   - (i) $\#X \in C$ and $X \twoheadrightarrow_\beta B$.
   - (ii) $\#X \notin C$ and $X \twoheadrightarrow_\beta A$.
3. (Inseparability) If $\mathcal{A}, \mathcal{B} \subseteq \Lambda'$ are nonempty and both are closed under beta equality within $\Lambda'$, then $\#\mathcal{A}$ and $\#\mathcal{B}$ are computably inseparable.
4. (Only two decidable ones) Let $\mathcal{A} \subseteq \Lambda'$ be closed under beta equality within $\Lambda'$. Then $\#\mathcal{A}$ is a decidable set exactly when $\mathcal{A} = \emptyset$ or $\mathcal{A} = \Lambda'$.
5. (Terms that answer true or false) Let $P \in \Lambda'$ and suppose that for every $M \in \Lambda'$ the term $PM$ is beta equivalent to $\mathsf{T}$ or to $\mathsf{F}$. Then $PM =_\beta \mathsf{T}$ for all $M \in \Lambda'$, or $PM =_\beta \mathsf{F}$ for all $M \in \Lambda'$.
:::

## 직관

[[fixed-point-combinators|고정점 결합자]]는 $X =_\beta GX$인 항을 줍니다. 여기서 $G$가 받는 것은 $X$라는 항이고, $G$는 $X$를 적용해 볼 수는 있어도 $X$가 어떻게 생겼는지 읽을 수는 없습니다. (1)의 $G$는 $X$의 부호를 숫자로 받습니다. 부호에서는 $X$의 생김새를 모두 읽을 수 있습니다. 그러니 (1)은 자기 자신의 글을 읽고 그 내용에 따라 움직이는 항이 있다는 말입니다.

이것으로 판정하는 사람을 속일 수 있습니다. 누가 항의 부호만 보고 "이 항은 $A$ 쪽"인지 "$B$ 쪽"인지 계산으로 가려 준다고 합시다. 그 계산은 람다 항으로 옮길 수 있으므로, 자기 부호를 그 판정에 넣어 보고 $A$ 쪽이라는 답이 나오면 $B$가 되고 $B$ 쪽이라는 답이 나오면 $A$가 되는 항을 만들 수 있습니다. 점을 보러 온 손님이 점괘를 먼저 엿듣고 꼭 반대로 행동하는 것과 같습니다. 점괘가 (2)의 $C$, 엿듣는 일이 (1), 반대로 행동하는 일이 숫자로 가르는 항 $\mathsf{Z}$입니다.

(3)과 (4)는 이 항을 물음의 말로 옮긴 것입니다. 이때 베타 동치에 닫혀 있다는 가정이 필요합니다. (2)가 주는 것은 $X$가 $A$나 $B$로 축약된다는 것뿐이고, 그것에서 $X$가 $\mathcal{A}$나 $\mathcal{B}$에 든다는 결론을 얻는 자리에서 이 가정을 씁니다. 공집합이 아니라는 가정은 $A$와 $B$를 잡는 데 씁니다.

(5)에는 부호가 나오지 않습니다. 판정하는 것이 수의 함수가 아니라 항 $P$이고 $P$는 항 $M$을 그대로 받으므로, 보통의 고정점으로 충분합니다.

## 증명

:::idea
$n = \#W$를 받아 $W\,\overline{n}$의 부호를 내는 함수는 원시 재귀이므로 항 $D$로 λ-정의됩니다. $W = \lambda x.G(Dx)$를 자기 부호에 적용한 항이 (1)의 $X$입니다. (2)는 (1)의 $G$를 "판정의 반대쪽을 고르는 항"으로 잡은 것입니다.
:::

:::hint
$X = W\,\overline{\#W}$로 두면 $\#X$는 $\#W$에서 어떻게 계산되나요?
:::

:::hint
(4)는 (3)을 $\mathcal{B} = \Lambda' - \mathcal{A}$에 쓴 것입니다. $\mathcal{B}$도 베타 동치에 닫혀 있나요?
:::

:::hint
(5)에서 $PA =_\beta \mathsf{T}$이고 $PB =_\beta \mathsf{F}$라면, $X =_\beta PXBA$인 $X$에서 $PX$는 무엇일까요?
:::

:::proof
람다 항의 부호의 진술을 "부호의 (5)", 베타 축약의 진술을 "베타의 (8)", [[named-abstraction|이름 있는 추상화]]의 진술을 "이름의 (2)", 람다 항의 자유 변수의 진술을 "자유 변수의 (4)", 재귀 관계와 결정가능 집합의 진술을 "결정의 (7)"처럼 인용한다. $\operatorname{ap}$와 $\operatorname{ch}$는 람다 항의 부호의 것이다.

**준비.** $\Lambda'$은 닫힌 순수한 항을 모두 원소로 갖고, 람다 항의 (6)과 자유 변수의 (4)에 의해 $M, N \in \Lambda'$이면 $MN \in \Lambda'$이다.

**(1)** $n$에서 값이 $d(n) = \operatorname{ap}(n, \operatorname{ch}(n))$인 $1$자리 함수 $d$는 부호의 (4)에 의해 [[primitive-recursive-function|원시 재귀 함수]]의 합성이므로 원시 재귀 함수이다. [[primitive-recursive-functions-are-lambda-definable|원시 재귀 함수의 λ-정의]]의 (2)에 의해 $d$를 λ-정의하는 닫힌 순수한 항 $D$가 있다. [[lambda-definable-function|λ-정의 가능한 함수]]의 (1)에 의해 모든 수 $n$에서 $D\,\overline{n} \twoheadrightarrow_\beta \overline{d(n)}$이다.

자유 변수의 (1)에 의해 $G$의 자유 변수가 아닌 변수가 있고, 그 가운데 번호가 가장 작은 것을 $x$라 하자.
$$
\begin{gathered}
W = \lambda x.G(Dx), \\
X = W\,\overline{\#W}
\end{gathered}
$$
로 둔다. 부호의 (5)에 의해
$$
\begin{aligned}
\#X &= \operatorname{ap}(\#W, \operatorname{ch}(\#W)) \\
&= d(\#W)
\end{aligned}
$$
이다. 베타의 (8)에 의해 $X \to_\beta (G(Dx))[\overline{\#W}/x]$이다. $x$는 $G$의 자유 변수가 아니고 $D$는 닫힌 항이므로 자유 변수의 (2)와 (4)에 의해 이 대입은 $G$와 $D$를 바꾸지 않는다. 따라서 베타의 (2)에 의해
$$
\begin{aligned}
X &\to_\beta G(D\,\overline{\#W}) \\
&\twoheadrightarrow_\beta G\,\overline{d(\#W)} \\
&= G\,\overline{\#X}
\end{aligned}
$$
이다.

$D$와 처치 숫자는 닫힌 순수한 항이다. $G$가 순수한 항이면 람다 항의 (6)과 이름의 (7)에 의해 $W$와 $X$도 순수한 항이다. $G$가 닫힌 항이면 $G(Dx)$의 자유 변수는 $x$뿐이므로 이름의 (2)에 의해 $W$는 닫힌 항이고, 자유 변수의 (4)에 의해 $X$도 닫힌 항이다.

**(2)** [[lambda-definable-functions-are-partial-recursive|λ-정의 가능한 부분함수와 부분 재귀 함수의 일치]]의 (4)에 의해, $n \in C$이면 $E\,\overline{n} =_\beta \overline{1}$이고 $n \notin C$이면 $E\,\overline{n} =_\beta \overline{0}$인 닫힌 순수한 항 $E$가 있다. 처치 숫자는 베타 정규형이므로([[church-numerals|처치 숫자]]의 (2)) [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 두 $=_\beta$를 $\twoheadrightarrow_\beta$로 바꿀 수 있다.

$A$와 $B$의 자유 변수가 아닌 변수 가운데 번호가 가장 작은 것을 $x$라 하고
$$G = \lambda x.\mathsf{Z}(Ex)AB$$
로 둔다. $\mathsf{Z}$는 [[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]의 닫힌 순수한 항이다. (1)의 끝에서와 같은 까닭으로, $A$, $B$가 둘 다 순수한 항이면 $G$도 순수한 항이고, 둘 다 닫힌 항이면 $G$도 닫힌 항이다. 이 $G$에 (1)을 써서 얻는 $X$는 그래서 $\Lambda'$의 원소이다. (1)의 대입에서와 같이 $x$는 $A$, $B$, $E$, $\mathsf{Z}$의 자유 변수가 아니므로
$$
\begin{aligned}
X &\twoheadrightarrow_\beta G\,\overline{\#X} \\
&\to_\beta \mathsf{Z}(E\,\overline{\#X})AB
\end{aligned}
$$
이다. 참·거짓과 짝의 (4)에 의해 $\mathsf{Z}\,\overline{0}\,AB$는 $A$로, $\mathsf{Z}\,\overline{1}\,AB$는 $B$로 베타 축약된다. $\#X \in C$이면 오른쪽 항은 $\mathsf{Z}\,\overline{1}\,AB$를 거쳐 $B$로 베타 축약되고, $\#X \notin C$이면 $\mathsf{Z}\,\overline{0}\,AB$를 거쳐 $A$로 베타 축약된다.

**(3)** $\#\mathcal{A} \subseteq C$이고 $C \cap \#\mathcal{B} = \emptyset$인 결정가능 집합 $C$가 있다고 하자. $\mathcal{A}$와 $\mathcal{B}$가 공집합이 아니므로 $A \in \mathcal{A}$와 $B \in \mathcal{B}$를 하나씩 잡고, 이 $C$, $A$, $B$에 (2)를 써서 $X \in \Lambda'$을 얻는다.
- (i)이면 $X =_\beta B$이고 $\mathcal{B}$가 $\Lambda'$ 안에서 베타 동치에 닫혀 있으므로 $X \in \mathcal{B}$이다. 그러면 $\#X \in C \cap \#\mathcal{B}$이므로 모순이다.
- (ii)이면 같은 까닭으로 $X =_\beta A$에서 $X \in \mathcal{A}$이고 $\#X \in \#\mathcal{A} \subseteq C$이므로 $\#X \notin C$에 모순이다.

**(4)** 부호의 (2)와 결정의 (1), (7)에 의해 $\#\Lambda'$은 결정가능 집합이고, 그 여집합과의 교집합 $\emptyset$도 결정의 (2)와 (7)에 의해 결정가능 집합이다. 그러므로 $\mathcal{A}$가 $\emptyset$이거나 $\Lambda'$이면 $\#\mathcal{A}$는 결정가능 집합이다.

$\mathcal{A}$가 $\emptyset$도 $\Lambda'$도 아니라 하고 $\mathcal{B} = \Lambda' - \mathcal{A}$로 둔다. $\mathcal{B}$는 공집합이 아니다. $M \in \mathcal{B}$, $N \in \Lambda'$이고 $M =_\beta N$일 때 $N \in \mathcal{A}$라면 $N =_\beta M$에서 $M \in \mathcal{A}$가 되어 모순이므로 $N \in \mathcal{B}$이다. 곧 $\mathcal{B}$도 $\Lambda'$ 안에서 베타 동치에 닫혀 있다. 부호의 (1)에 의해 다른 항의 부호는 다르므로 $\#\mathcal{A} \cap \#\mathcal{B} = \emptyset$이다. $\#\mathcal{A}$가 결정가능 집합이라면 $C = \#\mathcal{A}$가 $\#\mathcal{A}$와 $\#\mathcal{B}$의 결정가능한 분리가 되어 (3)에 모순이다.

**(5)** 결론이 거짓이라 하자. 그러면 $PA$가 $\mathsf{F}$와 베타 동치가 아닌 $A \in \Lambda'$과 $PB$가 $\mathsf{T}$와 베타 동치가 아닌 $B \in \Lambda'$이 있고, 가정에 의해 $PA =_\beta \mathsf{T}$, $PB =_\beta \mathsf{F}$이다. $P$, $A$, $B$의 자유 변수가 아닌 변수 가운데 번호가 가장 작은 것을 $x$라 하고
$$
\begin{gathered}
G = \lambda x.PxBA, \\
X = \Theta G
\end{gathered}
$$
로 둔다. $\Theta$는 [[fixed-point-combinators|고정점 결합자]]의 닫힌 순수한 항이다. (2)에서와 같이 $G \in \Lambda'$이고 준비에 의해 $X \in \Lambda'$이다. 고정점 결합자의 (1)과 베타의 (8)에 의해
$$X =_\beta GX =_\beta PXBA$$
이다. 가정에 의해 $PX$는 $\mathsf{T}$나 $\mathsf{F}$와 베타 동치이다. 참·거짓과 짝의 (1)에 의해 $\mathsf{T}BA =_\beta B$이고 $\mathsf{F}BA =_\beta A$이다.
- $PX =_\beta \mathsf{T}$이면 $X =_\beta \mathsf{T}BA =_\beta B$이므로 $PX =_\beta PB =_\beta \mathsf{F}$이다.
- $PX =_\beta \mathsf{F}$이면 $X =_\beta \mathsf{F}BA =_\beta A$이므로 $PX =_\beta PA =_\beta \mathsf{T}$이다.

어느 경우에나 $\mathsf{T} =_\beta \mathsf{F}$가 되어 참·거짓과 짝의 (1)에 모순이다.
:::

## 예시와 반례

:::example[자기 부호를 계산하는 항]
(1)을 $G = \mathsf{I}$로 쓰면 $X \twoheadrightarrow_\beta \mathsf{I}\,\overline{\#X} \to_\beta \overline{\#X}$인 닫힌 순수한 항 $X$를 얻습니다. 이 항의 정규형은 자기 자신의 부호를 적은 처치 숫자입니다. $G = \mathsf{suc}$로 쓰면 자기 부호보다 $1$ 큰 수를 내는 닫힌 순수한 항이 나옵니다($\mathsf{suc}$는 [[church-numerals|처치 숫자]]의 것이고 $\mathsf{suc}\,\overline{n} \twoheadrightarrow_\beta \overline{n+1}$입니다).
:::

:::example[백 걸음까지만 기다려 보는 판정]
가장 왼쪽 축약을 백 걸음 해 보고 그 안에 베타 정규형에 이른 항만 "정규형이 있다"고 답하기로 합시다. 이 답이 "있다"인 항의 부호 전체를 $C$라 하면, $C$는 [[beta-equality-is-ce|베타 축약과 베타 동치의 계산 가능성]]의 (3)의 $\operatorname{lstep}$을 백 번 거듭 적용한 값이 베타 정규형의 부호인 $a \in \#\Lambda$ 전체입니다. 같은 항목의 (1), [[primitive-recursive-function-examples|원시 재귀 함수의 예]]의 (4), [[primitive-recursive-relation|원시 재귀 관계]]의 (2)와 (3)에 의해 $C$는 원시 재귀 집합이고, 따라서 결정가능 집합입니다.

(2)를 $A = \mathsf{I}$, $B = \boldsymbol{\Omega}$로 쓰면 닫힌 순수한 항 $X$가 나옵니다. $\#X \in C$이면 $X$는 베타 정규형을 갖는데 $X =_\beta \boldsymbol{\Omega}$이므로 [[beta-normal-form|베타 정규형]]의 (4)와 (5)에 모순입니다. 그러므로 $\#X \notin C$이고 $X \twoheadrightarrow_\beta \mathsf{I}$입니다. 곧 $X$는 정규형 $\mathsf{I}$를 갖지만 백 걸음 안에는 이르지 않습니다.
:::

:::example[참과 거짓을 미리 약속받은 경우]
$\mathsf{T}$와 베타 동치인 닫힌 순수한 항 전체를 $\mathcal{A}$, $\mathsf{F}$와 베타 동치인 닫힌 순수한 항 전체를 $\mathcal{B}$라 합시다. (3)에 의해 $\#\mathcal{A}$에서는 $1$, $\#\mathcal{B}$에서는 $0$이고 나머지 수에서는 아무 값이나 갖는 재귀 함수 $f$는 없습니다. 있다면 $f(a) = 1$인 $a$ 전체는 결정가능 집합이고([[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)) $\#\mathcal{A}$와 $\#\mathcal{B}$의 결정가능한 분리가 되기 때문입니다. 둘 가운데 하나라고 약속받은 항만 옳게 가르면 되는데도, 모든 수에서 값을 내야 하는 계산으로는 할 수 없습니다.
:::

:::counterexample[베타 동치에 닫혀 있지 않은 집합]
(4)에서 닫혀 있다는 가정을 뺄 수 없습니다. 베타 정규형인 닫힌 순수한 항 전체의 집합 $\mathcal{A}$는 $\mathsf{I}$를 품고 $\boldsymbol{\Omega}$를 품지 않으므로 공집합도 전체도 아닙니다. 그런데 [[beta-equality-is-ce|베타 축약과 베타 동치의 계산 가능성]]의 (1)과 [[codes-of-lambda-terms|람다 항의 부호]]의 (2)에 의해 $\#\mathcal{A}$는 결정가능 집합입니다. $\mathsf{I} \in \mathcal{A}$이고 $\mathsf{I}\mathsf{I} =_\beta \mathsf{I}$인데 $\mathsf{I}\mathsf{I} \notin \mathcal{A}$이므로 $\mathcal{A}$는 베타 동치에 닫혀 있지 않습니다. "정규형인가"는 항의 생김새에 관한 물음이고 "정규형을 갖는가"는 베타 동치인 항들이 함께 갖는 성질에 관한 물음입니다.
:::

## 확인 질문

:::check[모든 항 $M$에서 $QM =_\beta \overline{\#M}$인 항 $Q$가 있는가?]
없습니다. $\mathsf{I}\mathsf{I} =_\beta \mathsf{I}$이므로 $Q(\mathsf{I}\mathsf{I}) =_\beta Q\mathsf{I}$인데, $\mathsf{I}\mathsf{I}$와 $\mathsf{I}$는 다른 항이어서 부호가 다르고 다른 처치 숫자는 베타 동치가 아닙니다. (1)은 항에서 그 부호를 읽어 내는 $Q$를 주는 것이 아니라, 부호를 미리 품고 있는 $X$를 하나 만들어 줍니다.
:::

:::check[추상화와 베타 동치인 닫힌 순수한 항 전체의 부호의 집합은 결정가능한가?]
아닙니다. 이 집합은 닫힌 순수한 항 전체 안에서 베타 동치에 닫혀 있고 $\mathsf{I}$를 품습니다. $\boldsymbol{\Omega}$는 품지 않습니다. $\boldsymbol{\Omega} =_\beta \lambda M$이면 [[church-rosser-theorem|처치–로서 정리]]의 (1)에 의해 두 항이 함께 가는 항이 있는데, $\boldsymbol{\Omega}$에서 갈 수 있는 항은 적용인 $\boldsymbol{\Omega}$뿐이고([[beta-normal-form|베타 정규형]]의 (5)) $\lambda M$에서 갈 수 있는 항은 추상화뿐입니다([[beta-reduction|베타 축약]]의 (3)). (4)에 의해 결정가능 집합이 아닙니다.
:::
