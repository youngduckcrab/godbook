---
title: 임의의 체 위의 강한 영점정리
title_en: Strong Nullstellensatz over an Arbitrary Field
aliases: [근기와 극대 아이디얼의 교집합, strong Nullstellensatz, radical as intersection of maximal ideals, Rabinowitsch trick]
kind: theorem
field: algebraic-geometry
msc: ["14A05", "13B25"]
level: undergrad
summary: 체 위의 유한생성 가환 대수에서 진아이디얼의 근기는 그것을 포함하는 극대 아이디얼 전체의 교집합이다. 다항식으로 말하면, 다항식 f 의 거듭제곱이 아이디얼 I 에 드는 것은 k 위의 모든 유한 확대체에서 I 의 영점마다 f 의 값이 0 인 것과 같다.
requires: [field, ideal, prime-number, maximal-and-prime-ideals, quotient-ring, polynomial-ring-in-several-variables, algebraic-set, vanishing-ideal, radical-of-an-ideal, maximal-condition-on-submodules, ring-of-fractions, local-ring, finitely-generated-algebra, zariski-lemma, weak-nullstellensatz-over-an-arbitrary-field]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Hilbert Nullstellensatz, Theorem 00FV 의 (2)와 증명, algebra.tex:6530–6615; 절 Jacobson rings, Definition 00G0, algebra.tex:6666–6672; Lemma 00G1, algebra.tex:6674–6682; Example 00G5, algebra.tex:6836–6849"
    checked: original
    note: "(1)은 Theorem 00FV 의 (2)와 그 뒤의 문장 'The same is true in any finite type k-algebra' 이다. 출처는 근기 아이디얼에 관하여 진술하고, 이 항목은 아무 진아이디얼의 근기로 적었다. 증명은 출처와 같이 분수환의 극대 아이디얼을 끌어온다. (3)은 (1)을 점의 말로 옮긴 것이다. 출처는 근기 아이디얼이 모두 그것을 포함하는 극대 아이디얼의 교집합인 환을 야콥슨 환이라 부르고(Definition 00G0), (1)을 체 위의 유한형 대수가 야콥슨 환이라는 말로 다시 적는다(Lemma 00G1). (5)는 극대 아이디얼이 유한 개이고 체가 아닌 정역은 야콥슨 환이 아니라는 Example 00G5 의 특별한 경우이다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Nullstellensatz.lean, vanishingIdeal_zeroLocus_eq_radical 170–181; Mathlib/RingTheory/Jacobson/Ring.lean, radical_eq_jacobson 102–104"
    checked: original
    note: "형식화도 근기가 극대 아이디얼의 교집합이라는 것에서 영점정리를 얻는다. 영점은 k 를 품는 대수적으로 닫힌 체 하나에서 잡는다. (4)는 그 체가 k 인 경우이다."
  - ref: stevens-early-proofs-nullstellensatz
    loc: "1쪽, 13쪽"
    checked: original
    note: "대수적으로 닫힌 체 위의 진술 (4)와, 부정원을 하나 더하여 약한 꼴에서 얻는 라비노비치의 증명이 있다. 이 항목의 분수환은 그 부정원을 f 의 역수로 읽은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고, 이 항목들에서 새로 쓴 증명과 끝의 경우(부정원 0 개·1 개, 체, 단위 아이디얼)를 다시 따졌다. 출처의 줄 번호를 원문에서 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]라 하자. 유한생성 가환 $k$-대수, $k$ 위의 유한 확대체, 대입한 값 $f(a)$는 [[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 것이고, 근기 $\operatorname{rad} I$는 [[radical-of-an-ideal|아이디얼의 근기]], 극대 아이디얼과 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]], 체 $L$ 안의 영점은 [[weak-nullstellensatz-over-an-arbitrary-field|임의의 체 위의 약한 영점정리]]의 것이다. 다음이 성립한다. (1)과 (2)에서 $A$는 유한생성 가환 $k$-대수이고, (3)과 (4)에서 $n$은 $0$ 이상인 정수, $P = k[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며 $I$는 $P$의 [[ideal|아이디얼]]이다($I = P$도 허락한다).

1. (근기와 극대 아이디얼) $J$가 $A$의 진아이디얼이면 $\operatorname{rad} J$는 $J$를 포함하는 $A$의 극대 아이디얼 전체의 교집합이다.
2. (두 경우) $A$의 모든 극대 아이디얼에 속하는 원소는 정확히 $f^m = 0$인 정수 $m \ge 1$이 있는 $f \in A$이다. $A$의 소 아이디얼은 그것을 포함하는 극대 아이디얼 전체의 교집합이다.
3. (강한 영점정리) $f \in P$에 대하여, $f \in \operatorname{rad} I$인 것은 정확히 $k$ 위의 모든 유한 확대체 $L$과 $I$의 $L^n$ 안의 모든 영점 $a$에서 $f(a) = 0$일 때이다. 따라서 $s \ge 0$이고 $f, f_1, \dots, f_s \in P$일 때,
   $$
   f^m = f_1h_1 + \cdots + f_sh_s
   $$
   인 정수 $m \ge 1$과 $h_1, \dots, h_s \in P$가 있는 것은 정확히, $k$ 위의 모든 유한 확대체 $L$과 $f_1(a) = \cdots = f_s(a) = 0$인 모든 $a \in L^n$에서 $f(a) = 0$일 때이다.
4. (대수적으로 닫힌 체) 차수가 $1$ 이상인 모든 $g \in k[X]$가 $k$ 안에 근을 가지면 $\operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I$이다. $\mathbf{Z}$와 $\operatorname{Van}$은 [[algebraic-set|대수적 집합]]과 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 것이다.
5. (체가 아닌 환 위에서는 성립하지 않는다) $p$가 [[prime-number|소수]]이고 $R$이 [[zariski-lemma|자리스키의 보조정리]]의 (4)의 환이라 하자. $R$의 극대 아이디얼은 $pR$ 하나뿐이고 $\operatorname{rad} \{0\} = \{0\} \ne pR$이다. 따라서 (1)과 (2)에서 $k$를 $R$로, $A$를 가환 $R$-대수 $R$로 바꿀 수 없다.
:::

:::english
Let $k$ be a field. Finitely generated commutative $k$-algebras, finite extension fields of $k$ and the value $f(a)$ are as in finitely generated algebras over a commutative ring, the radical $\operatorname{rad} I$ is as in the radical of an ideal, maximal and prime ideals are as in maximal and prime ideals, and zeros in a field $L$ are as in the weak Nullstellensatz over an arbitrary field. The following hold. In (1) and (2), $A$ is a finitely generated commutative $k$-algebra; in (3) and (4), $n$ is an integer with $n \ge 0$, $P = k[X_1, \dots, X_n]$ is the polynomial ring in several variables, and $I$ is an ideal of $P$ ($I = P$ is allowed).

1. (The radical and maximal ideals) If $J$ is a proper ideal of $A$, then $\operatorname{rad} J$ is the intersection of all maximal ideals of $A$ containing $J$.
2. (Two cases) The elements which belong to all maximal ideals of $A$ are exactly the $f \in A$ for which there is an integer $m \ge 1$ with $f^m = 0$. A prime ideal of $A$ is the intersection of all maximal ideals containing it.
3. (Strong Nullstellensatz) For $f \in P$ we have $f \in \operatorname{rad} I$ exactly when $f(a) = 0$ for all finite extension fields $L$ of $k$ and all zeros $a$ of $I$ in $L^n$. Hence, for $s \ge 0$ and $f, f_1, \dots, f_s \in P$, there are an integer $m \ge 1$ and $h_1, \dots, h_s \in P$ with
   $$
   f^m = f_1h_1 + \cdots + f_sh_s
   $$
   exactly when $f(a) = 0$ for all finite extension fields $L$ of $k$ and all $a \in L^n$ with $f_1(a) = \cdots = f_s(a) = 0$.
4. (Algebraically closed fields) If every $g \in k[X]$ of degree at least $1$ has a root in $k$, then $\operatorname{Van}(\mathbf{Z}(I)) = \operatorname{rad} I$. Here $\mathbf{Z}$ and $\operatorname{Van}$ are as in algebraic sets and vanishing ideals.
5. (It fails over rings which are not fields) Let $p$ be a prime number and let $R$ be the ring in (4) of Zariski's lemma. The only maximal ideal of $R$ is $pR$, and $\operatorname{rad} \{0\} = \{0\} \ne pR$. Hence in (1) and (2) one cannot replace $k$ by $R$ and $A$ by the commutative $R$-algebra $R$.
:::

## 직관

약한 꼴은 "공통 영점이 없으면 $1$이 아이디얼에 든다"는 말이었습니다. 강한 꼴은 공통 영점이 있을 때의 이야기입니다. 유한 확대체까지 살펴본 공통 영점마다 $0$이 되는 $f$가 있다면, $f$ 자신은 아니더라도 그 거듭제곱은 아이디얼에 듭니다. 거듭제곱이 끼어드는 까닭은 $X^2$과 $X$처럼 영점은 같지만 아이디얼은 다른 경우가 있기 때문입니다.

약한 꼴에서 강한 꼴로 가는 다리는 "$f$로 나누기"입니다. $f$가 $\operatorname{rad} I$에 들지 않으면 $P/I$에서 $f$의 어떤 거듭제곱도 $0$이 아니므로, $f$를 분모로 허락한 환 $(P/I)_f$를 만들 수 있습니다. 이 환의 극대 아이디얼 하나를 잡으면 $I$의 영점이면서 $f$가 $0$이 아닌 점이 나옵니다. $f$가 분모에 들어간 환에서는 $f$가 가역원이라 어떤 극대 아이디얼에도 속하지 않기 때문입니다.

그 점이 $P$의 극대 아이디얼로 내려온다는 보장이 필요한데, 그것이 [[zariski-lemma|자리스키의 보조정리]]의 (3)입니다. (5)의 환에서는 바로 이 부분이 무너집니다.

$k = \mathbb{C}$인 경우의 다른 증명은 [[strong-nullstellensatz|힐베르트 영점정리의 강한 꼴]]에 있습니다.

## 증명

:::idea
$f \notin \operatorname{rad} J$이면 $A/J$에서 $f$를 분모로 허락한 분수환의 극대 아이디얼을 $A$로 끌어온다.
:::

:::hint
$(A/J)_{\overline{f}}$도 유한생성 가환 $k$-대수입니다.
:::

:::hint
(3) 다항식환의 극대 아이디얼은 유한 확대체의 점에서 옵니다.
:::

:::proof
**1.** $\mathfrak{m}$이 $J$를 포함하는 극대 아이디얼이면 $\mathfrak{m}$은 소 아이디얼이므로 [[radical-of-an-ideal|아이디얼의 근기]]의 (4)와 (2)에 의해 $\operatorname{rad} J \subseteq \operatorname{rad} \mathfrak{m} = \mathfrak{m}$이다. 따라서 $\operatorname{rad} J$는 교집합에 포함된다.

거꾸로 $f \in A$이고 $f \notin \operatorname{rad} J$라 하자. $J$를 포함하고 $f$를 품지 않는 극대 아이디얼을 찾으면 된다. [[quotient-ring|몫환]] $A/J$에서 $\overline{f} = f + J$라 하면 $0$ 이상인 모든 정수 $m$에서 $\overline{f}^m \ne 0$이다($m = 0$일 때는 $J$가 진아이디얼이기 때문이다). 따라서 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (7)의 (ii)의 $B = (A/J)_{\overline{f}}$가 있고, [[finitely-generated-algebra|유한생성 대수]]의 (3)의 (i)과 (ii)에 의해 $B$는 유한생성 가환 $k$-대수이다. 같은 항목의 (4)에 의해 $B$는 극대 조건을 가지므로 [[maximal-condition-on-submodules|극대 조건]]의 (4)에 의해 극대 아이디얼 $\mathfrak{n}$을 갖는다. $\varphi : A \to B$를 $c$를 $\frac{c + J}{1}$로 보내는 $k$-대수 준동형이라 하면, 자리스키의 보조정리의 (3)에 의해 $\mathfrak{m} = \varphi^{-1}(\mathfrak{n})$은 $A$의 극대 아이디얼이다. $\varphi(J) = \{0\}$이므로 $J \subseteq \mathfrak{m}$이다. $\varphi(f)$는 $B$의 가역원이고 $\mathfrak{n}$은 진아이디얼이므로 $\varphi(f) \notin \mathfrak{n}$, 곧 $f \notin \mathfrak{m}$이다.

**2.** 앞 문장은 $J = \{0\}$에, 뒤 문장은 $J$가 소 아이디얼일 때에 (1)을 쓴 것이다. 소 아이디얼 $Q$에서는 $\operatorname{rad} Q = Q$이다.

**3.** $f \in \operatorname{rad} I$이고 $f^m \in I$, $m \ge 1$이라 하자. $a \in L^n$이 $I$의 영점이면 $f(a)^m = 0$이고 $L$은 체이므로 $f(a) = 0$이다. 거꾸로 $f \notin \operatorname{rad} I$라 하자. 그러면 $I \ne P$이므로 (1)에 의해 $I \subseteq \mathfrak{m}$이고 $f \notin \mathfrak{m}$인 $P$의 극대 아이디얼 $\mathfrak{m}$이 있다. [[weak-nullstellensatz-over-an-arbitrary-field|약한 영점정리]]의 (2)에 의해 $\mathfrak{m} = \{g \in P : g(a) = 0\}$인 유한 확대체 $L$과 $a \in L^n$이 있다. $a$는 $I$의 영점이고 $f(a) \ne 0$이다. 뒤 문장은 $I = f_1P + \cdots + f_sP$인 경우이다.

**4.** 약한 영점정리의 (4)의 (ii)에 의해 $P$의 극대 아이디얼은 모두 $a \in k^n$에 대한 $\mathfrak{m}_a$이다. $f \in \operatorname{rad} I$이면 근기의 (5)의 (ii)에 의해 $f \in \operatorname{Van}(\mathbf{Z}(I))$이다. $f \notin \operatorname{rad} I$이면 (3)의 증명의 $\mathfrak{m}$이 $\mathfrak{m}_a$, $a \in k^n$이므로 $a \in \mathbf{Z}(I)$이고 $f(a) \ne 0$, 곧 $f \notin \operatorname{Van}(\mathbf{Z}(I))$이다.

**5.** $\frac{a}{s} \in R$($p \nmid s$)에서 $p \nmid a$이면 $\frac{s}{a} \in R$이므로 $\frac{a}{s}$는 가역원이다. $p \mid a$이면 $\frac{a}{s} \in pR$이다. 자리스키의 보조정리의 (4)의 증명에서 $\frac{1}{p} \notin R$이므로 $pR$은 진아이디얼이다. [[local-ring|국소환]]의 (1)의 (라)와 (2)에 의해 $R$은 국소환이고 극대 아이디얼은 $pR$ 하나뿐이다. $R$은 정역이므로 $\operatorname{rad} \{0\} = \{0\}$이고, $p$는 모든 극대 아이디얼에 속하지만 어떤 거듭제곱도 $0$이 아니다.
:::

## 예시와 반례

:::example[거듭제곱이 필요한 경우]
$P = \mathbb{Q}[X, Y]$, $I = (X^2 - Y^3)P + YP$라 합시다. $I$의 영점은 어느 유한 확대체에서나 $(0, 0)$ 하나이고 $f = X$는 거기서 $0$입니다. $X \notin I$이지만 $X^2 = (X^2 - Y^3) + Y^2 \cdot Y \in I$입니다. $I$의 원소는 $Y = 0$을 넣으면 $X^2$의 배수가 되므로 $X \notin I$입니다.
:::

:::example[유리수의 점이 없는 곡선]
$P = \mathbb{Q}[X, Y]$, $I = (X^2 - 2Y^2)P$이면 $\mathbb{Q}^2$ 안의 영점은 $(0, 0)$뿐입니다. $\mathbb{Q}^2$만 보면 $X$는 모든 영점에서 $0$이지만 $X \notin \operatorname{rad} I$입니다. (3)이 그 까닭을 알려 줍니다. $\sqrt{2}$를 붙인 유한 확대체의 점 $(\sqrt{2}, 1)$이 $I$의 영점이고 거기서 $X$의 값은 $0$이 아닙니다.
:::

:::counterexample[k 안의 점만 보면]
$k = \mathbb{Q}$, $n = 1$, $I = (X_1^2 + 1)P$이면 $\mathbf{Z}(I) = \emptyset$이므로 $\operatorname{Van}(\mathbf{Z}(I)) = P$이지만 $\operatorname{rad} I$는 진아이디얼입니다. (4)의 가정을 뺄 수 없습니다.
:::

:::counterexample[극대 아이디얼을 유한 개만 쓰면]
(1)의 교집합은 유한 개로 끝나지 않을 수 있습니다. $A = k[X]$에서 $\{0\}$은 근기 아이디얼이지만, 극대 아이디얼 유한 개 $g_1A, \dots, g_rA$의 교집합에는 $0$이 아닌 $g_1 \cdots g_r$이 들어 있습니다.
:::

## 확인 질문

:::check[I = P 일 때 (3)은 왜 성립하는가?]
$I = P$이면 $1 \in I$이므로 어느 체에도 영점이 없고, 오른쪽 조건은 모든 $f$에서 성립합니다. 왼쪽도 $\operatorname{rad} P = P$이므로 모든 $f$에서 성립합니다.
:::

:::check[f 와 g 가 P 의 원소이고 모든 유한 확대체에서 영점이 같으면 f 와 g 는 어떤 관계인가?]
(3)에 의해 $f$의 어떤 거듭제곱이 $g$의 배수이고 $g$의 어떤 거듭제곱이 $f$의 배수입니다. $P$는 유일 인수분해 정역이므로 $f$와 $g$가 $0$이 아니면 두 다항식의 기약 인수는 연관원을 같은 것으로 볼 때 같습니다. 지수는 다를 수 있습니다.
:::
