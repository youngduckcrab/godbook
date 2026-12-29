---
title: 임의의 체 위의 약한 영점정리
title_en: Weak Nullstellensatz over an Arbitrary Field
aliases: [다항식환의 극대 아이디얼, weak Nullstellensatz, maximal ideals of polynomial rings]
kind: theorem
field: algebraic-geometry
msc: ["14A05", "13B25"]
level: undergrad
summary: 체 k 위의 다항식환의 진아이디얼은 k 위의 어떤 유한 확대체 안에 공통 영점을 갖는다. 극대 아이디얼은 유한 확대체의 점 하나에서 0 이 되는 다항식 전체이고, k 가 대수적으로 닫혀 있으면 k 안의 점만으로 충분하다.
requires: [field, ideal, maximal-and-prime-ideals, homomorphism-through-a-quotient-ring, irreducible-polynomial, algebraic-element-and-minimal-polynomial, finite-extension-is-algebraic, polynomial-ring-in-several-variables, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables, algebraic-set, vanishing-ideal, maximal-condition-on-submodules, finitely-generated-algebra, zariski-lemma]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Hilbert Nullstellensatz, Theorem 00FV 의 (1), algebra.tex:6533–6615"
    checked: original
    note: "출처는 극대 아이디얼의 잉여체가 k 의 유한 확대라는 것을 진술하고, 이 항목은 그것을 점과 공통 영점의 말로 옮겼다."
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Nullstellensatz.lean, eq_vanishingIdeal_singleton_of_isMaximal 152–163; isMaximal_iff_eq_vanishingIdeal_singleton 165–168"
    checked: original
    note: "형식화는 k 를 품는 대수적으로 닫힌 체 K 를 하나 정하고 극대 아이디얼을 K 안의 점의 것으로 쓴다. 이 항목은 k 위의 유한 확대체를 그때그때 쓰므로 그런 K 가 있다는 것을 쓰지 않는다. (4)의 (ii)는 k = K 인 경우이다."
  - ref: stevens-early-proofs-nullstellensatz
    loc: "1쪽, 13쪽"
    checked: original
    note: "공통 영점이 없는 아이디얼은 환 전체라는 말을 약한 영점정리라 부른다. 그 진술의 k 는 대수적으로 닫힌 체이므로 (4)의 (i)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고, 이 항목들에서 새로 쓴 증명과 끝의 경우(부정원 0 개·1 개, 체, 단위 아이디얼)를 다시 따졌다. 출처의 줄 번호를 원문에서 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $P = k[X_1, \dots, X_n]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 가환 $k$-대수, $k$ 위의 유한 확대체, 대입한 값 $f(a)$와 $k[a_1, \dots, a_n]$은 [[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 것이고, 아이디얼과 진아이디얼은 [[ideal|아이디얼]]의 것이다.

**체 $L$ 안의 영점.** 체 $L$이 가환 $k$-대수이고 $I$가 $P$의 아이디얼이라 하자. 모든 $f \in I$에서 $f(a) = 0$인 $a \in L^n$을 $I$의 $L^n$ 안의 **영점**이라 한다. $L = k$이면 그 전체는 [[algebraic-set|대수적 집합]]의 $\mathbf{Z}(I)$이다. $a \in L^n$에 대하여
$$
\mathfrak{m}_a = \{f \in P : f(a) = 0\}
$$
으로 쓴다.

다음이 성립한다.

1. (점이 주는 극대 아이디얼) $L$이 $k$ 위의 유한 확대체이고 $a \in L^n$이면, $\mathfrak{m}_a$는 $P$의 [[maximal-and-prime-ideals|극대 아이디얼]]이고 $P/\mathfrak{m}_a$는 $k$-대수로 $k[a_1, \dots, a_n]$과 동형이다.
2. (극대 아이디얼은 점에서 온다) $P$의 극대 아이디얼 $M$마다 $M = \mathfrak{m}_a$인 $k$ 위의 유한 확대체 $L$과 $a \in L^n$이 있다. $L = P/M$이고 $a_i = X_i + M$으로 잡을 수 있다.
3. (약한 영점정리) $I$가 $P$의 아이디얼일 때 다음은 서로 같다.
   - (가) $I$는 진아이디얼이다.
   - (나) $k$ 위의 어떤 유한 확대체 $L$에서 $I$가 $L^n$ 안에 영점을 갖는다.
   - (다) 가환 $k$-대수인 어떤 체 $L$에서 $I$가 $L^n$ 안에 영점을 갖는다.

   따라서 $s \ge 0$이고 $f_1, \dots, f_s \in P$일 때, $f_1h_1 + \cdots + f_sh_s = 1$인 $h_1, \dots, h_s \in P$가 있는 것은 정확히, $k$ 위의 어느 유한 확대체 $L$에서도 $f_1(a) = \cdots = f_s(a) = 0$인 $a \in L^n$이 없을 때이다.
4. (대수적으로 닫힌 체) $k$가 대수적으로 닫혀 있다고, 곧 차수가 $1$ 이상인 모든 $f \in k[X]$가 $k$ 안에 근을 갖는다고 하자.
   - (i) $I$가 $P$의 진아이디얼이면 $\mathbf{Z}(I) \ne \emptyset$이다.
   - (ii) $P$의 극대 아이디얼은 정확히 $a \in k^n$에 대한
     $$
     \begin{aligned}
     &\mathfrak{m}_a = (X_1 - a_1)P \\
     &\qquad + \cdots + (X_n - a_n)P
     \end{aligned}
     $$
     이고, $\mathfrak{m}_a$로 $a$가 하나로 정해진다.
5. (한 부정원과 역) $f \in k[X_1]$이 상수 다항식이 아니면 $k$ 위의 어떤 유한 확대체 $L$에 $f$의 영점이 있다. $k[X_1]$의 모든 진아이디얼이 $k^1$ 안에 영점을 가지면 $k$는 대수적으로 닫혀 있다.
:::

:::english
Let $k$ be a field, let $n$ be an integer with $n \ge 0$, and let $P = k[X_1, \dots, X_n]$ be the polynomial ring in several variables. Commutative $k$-algebras, finite extension fields of $k$, the value $f(a)$ and $k[a_1, \dots, a_n]$ are as in finitely generated algebras over a commutative ring, and ideals and proper ideals are as in ideals.

**Zeros in a field $L$.** Let a field $L$ be a commutative $k$-algebra and let $I$ be an ideal of $P$. An $a \in L^n$ with $f(a) = 0$ for all $f \in I$ is called a **zero** of $I$ in $L^n$. If $L = k$, the set of all of them is $\mathbf{Z}(I)$ as in algebraic sets. For $a \in L^n$ we write
$$
\mathfrak{m}_a = \{f \in P : f(a) = 0\}.
$$

The following hold.

1. (The maximal ideal given by a point) If $L$ is a finite extension field of $k$ and $a \in L^n$, then $\mathfrak{m}_a$ is a maximal ideal of $P$, and $P/\mathfrak{m}_a$ is isomorphic to $k[a_1, \dots, a_n]$ as a $k$-algebra.
2. (Maximal ideals come from points) For every maximal ideal $M$ of $P$ there are a finite extension field $L$ of $k$ and $a \in L^n$ with $M = \mathfrak{m}_a$. One can take $L = P/M$ and $a_i = X_i + M$.
3. (Weak Nullstellensatz) For an ideal $I$ of $P$ the following are equivalent.
   - (a) $I$ is a proper ideal.
   - (b) $I$ has a zero in $L^n$ for some finite extension field $L$ of $k$.
   - (c) $I$ has a zero in $L^n$ for some field $L$ which is a commutative $k$-algebra.

   Hence, for $s \ge 0$ and $f_1, \dots, f_s \in P$, there are $h_1, \dots, h_s \in P$ with $f_1h_1 + \cdots + f_sh_s = 1$ exactly when for no finite extension field $L$ of $k$ is there $a \in L^n$ with $f_1(a) = \cdots = f_s(a) = 0$.
4. (Algebraically closed fields) Suppose that $k$ is algebraically closed, that is, every $f \in k[X]$ of degree at least $1$ has a root in $k$.
   - (i) If $I$ is a proper ideal of $P$, then $\mathbf{Z}(I) \ne \emptyset$.
   - (ii) The maximal ideals of $P$ are exactly the ideals
     $$
     \begin{aligned}
     &\mathfrak{m}_a = (X_1 - a_1)P \\
     &\qquad + \cdots + (X_n - a_n)P
     \end{aligned}
     $$
     for $a \in k^n$, and $a$ is determined by $\mathfrak{m}_a$.
5. (One indeterminate and a converse) If $f \in k[X_1]$ is not a constant polynomial, then $f$ has a zero in some finite extension field $L$ of $k$. If every proper ideal of $k[X_1]$ has a zero in $k^1$, then $k$ is algebraically closed.
:::

## 직관

연립방정식 $f_1 = \cdots = f_s = 0$이 해를 갖지 않는다는 것을 어떻게 남에게 확인시킬 수 있을까요? $f_1h_1 + \cdots + f_sh_s = 1$이 되는 $h_i$를 보여 주면 됩니다. 해가 있다면 그것을 넣은 왼쪽은 $0$이고 오른쪽은 $1$이기 때문입니다. 약한 영점정리는 해가 없을 때 이런 증거가 반드시 있다고 말합니다.

다만 어디에서 해를 찾는지를 분명히 해야 합니다. $X^2 + 1 = 0$은 실수의 해가 없지만 위와 같은 증거도 없습니다. 복소수의 해가 있기 때문입니다. 아무 체 $k$에서나 성립하는 말은 "$k$를 유한 확대한 모든 체에서 해가 없으면 증거가 있다"입니다.

극대 아이디얼과 점의 관계도 같은 틀에 들어갑니다. 점 $a$에서 $0$이 되는 다항식을 모으면 극대 아이디얼 $\mathfrak{m}_a$가 됩니다. 거꾸로 극대 아이디얼 $M$이 주어지면 $P/M$이라는 체에서 $X_i$의 잉여류를 좌표로 읽어 점을 얻습니다. 이 체가 $k$에서 멀리 떨어져 있지 않다는 것, 곧 유한 확대라는 것이 [[zariski-lemma|자리스키의 보조정리]]입니다.

$k = \mathbb{C}$인 경우는 [[weak-nullstellensatz|힐베르트 영점정리의 약한 꼴]]에서 이미 보았습니다. 대수적으로 닫힌 체에서의 다른 증명은 [[nullstellensatz-over-algebraically-closed-fields|대수적으로 닫힌 체의 영점정리]]에 있습니다.

## 증명

:::idea
극대 아이디얼로 나눈 환을 체로 보고, 부정원의 잉여류를 점의 좌표로 읽는다. 자리스키의 보조정리가 그 체가 유한 확대체임을 알려 준다.
:::

:::hint
$L = P/M$에서 $a_i = X_i + M$이라 하면 $f(a)$는 무엇인가요?
:::

:::hint
(4) $k$가 대수적으로 닫혀 있으면 유한 확대체의 원소의 최소다항식은 몇 차인가요?
:::

:::proof
**1.** $\mathfrak{m}_a$는 $f$를 $f(a)$로 보내는 $k$-대수 준동형 $P \to L$의 핵이고 그 상은 $k[a_1, \dots, a_n]$이다. [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (2)에 의해 $P/\mathfrak{m}_a$는 $k[a_1, \dots, a_n]$과 동형이고, 이것은 $k$를 포함하는 $L$의 부분환이므로 유한생성 대수의 (6)의 (iv)에 의해 체이다. 따라서 $\mathfrak{m}_a$는 극대 아이디얼이다.

**2.** $L = P/M$은 [[zariski-lemma|자리스키의 보조정리]]의 (2)에 의해 $k$ 위의 유한 확대체이다. 표준 준동형 $P \to P/M$은 $k$-대수 준동형이고 $X_i$를 $a_i$로 보내므로, 유한생성 대수의 (1)에 의해 모든 $f$에서 $f + M = f(a)$이다. 따라서 $f(a) = 0$인 것은 $f \in M$인 것과 같다.

**3.** (가) ⇒ (나): $P$는 유한생성 대수의 (4)에 의해 극대 조건을 가지므로 [[maximal-condition-on-submodules|극대 조건]]의 (4)에 의해 $I \subseteq M$인 극대 아이디얼 $M$이 있다. (2)의 $L$과 $a$를 잡으면 $I \subseteq \mathfrak{m}_a$이므로 $a$는 $I$의 영점이다. (나) ⇒ (다): 분명하다. (다) ⇒ (가): $a$가 $I$의 영점이면 $1$의 $a$에서의 값은 $1 \ne 0$이므로 $1 \notin I$이다.

뒤 문장은 $I = f_1P + \cdots + f_sP$에 (가)와 (나)가 같다는 것을 쓴 것이다. $1 \in I$인 것은 그런 $h_i$가 있는 것이고, $a$가 $I$의 영점인 것은 모든 $i$에서 $f_i(a) = 0$인 것이다. $s = 0$이면 $I = \{0\}$이고 두 쪽이 모두 성립하지 않는다.

**4.** $L$이 $k$ 위의 유한 확대체이고 $b \in L$이라 하자. [[finite-extension-is-algebraic|유한 확대는 대수적 확대]]의 (3)에 의해 $b$는 $k$ 위에서 대수적이고, 그 최소다항식 $m$은 기약이다. $m$은 $k$ 안에 근을 가지므로 [[irreducible-polynomial|기약 다항식]]의 (4)에 의해 $\deg m = 1$이고, [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (6)에 의해 $b \in k$이다. 따라서 $L = k$이다. 이것을 (3)의 (나)에 쓰면 (i)이고, (1)과 (2)에 쓰면 $P$의 극대 아이디얼은 정확히 $a \in k^n$에 대한 $\mathfrak{m}_a$이다. $\mathfrak{m}_a = \operatorname{Van}(\{a\})$이므로 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 (4)에 의해 진술의 꼴이다. $\mathfrak{m}_a = \mathfrak{m}_b$이면 $X_i - a_i \in \mathfrak{m}_b$이므로 $b_i = a_i$이다.

**5.** $f$가 상수 다항식이 아니면 $f$는 $0$도 가역원도 아니므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환의 성질]]의 (1)) $fk[X_1]$은 진아이디얼이다. (3)에 의해 유한 확대체 $L$ 안에 $f$의 영점이 있다. 뒤 문장을 보이자. $g \in k[X]$의 차수가 $1$ 이상이면 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (4)의 (i)의 동형사상에 의한 상 $g_1 \in k[X_1]$은 상수 다항식이 아니다. $g_1k[X_1]$은 진아이디얼이므로 가정에 의해 $g_1(c) = 0$인 $c \in k$가 있고, $g(c) = g_1(c) = 0$이다.
:::

## 예시와 반례

:::example[해가 없다는 증거 찾기]
$f_1 = X^2 + Y^2 - 1$, $f_2 = X - Y$, $f_3 = 2X^2 - 3 \in \mathbb{Q}[X, Y]$라 합시다. $X = Y$이면 $f_1$은 $2X^2 - 1$이 되어 $f_3$과 어긋납니다. 실제로
$$
\begin{aligned}
f_1 &+ (X + Y)f_2 - f_3 \\
&= X^2 + Y^2 - 1 \\
&\quad + X^2 - Y^2 - 2X^2 + 3 \\
&= 2
\end{aligned}
$$
이므로 양변을 $2$로 나누면 (3)의 식을 얻습니다.
:::

:::example[유리수 위의 극대 아이디얼과 점]
$\mathbb{Q}[X_1, X_2]$에서 $a = (\sqrt{2}, 1 + \sqrt{2})$이면 $\mathfrak{m}_a$는 $X_1^2 - 2$와 $X_2 - X_1 - 1$로 생성됩니다. 뒤의 식으로 $X_2$를 없애면 $\mathbb{Q}[X_1]$에서 $\sqrt{2}$를 근으로 갖는 다항식의 아이디얼이 남기 때문입니다. 점 $(-\sqrt{2}, 1 - \sqrt{2})$도 같은 아이디얼을 줍니다. (4)와 달리 $k$가 대수적으로 닫혀 있지 않으면 극대 아이디얼 하나에 점이 여러 개 대응할 수 있습니다.
:::

:::counterexample[k 안의 점만으로는 모자란다]
$k = \mathbb{Q}$, $I = (X^2 - 2)\mathbb{Q}[X, Y]$이면 $I$는 진아이디얼이지만 $\mathbb{Q}^2$ 안에 영점을 갖지 않습니다. (3)의 (나)에서 $L$을 $k$로 바꿀 수 없습니다.
:::

:::counterexample[유한 확대가 아닌 체의 점]
$L = \mathbb{R}$은 $k = \mathbb{Q}$ 위의 유한 확대체가 아닙니다. 원주율 $\pi$는 $\mathbb{Q}$ 위에서 대수적이 아니므로 $n = 1$, $a = (\pi)$이면 $\mathfrak{m}_a = \{0\}$이고, 이것은 $\mathbb{Q}[X_1]$의 극대 아이디얼이 아닙니다. (1)의 가정은 필요합니다.
:::

## 확인 질문

:::check[n = 0 이면 (2)와 (3)은 무엇을 말하는가?]
$P$는 상수 다항식만 가지므로 $k$와 동형인 체입니다. 아이디얼은 $\{0\}$과 $P$뿐이고, 극대 아이디얼은 $\{0\}$ 하나입니다. 이것은 $k^0$의 하나뿐인 점인 빈 열의 $\mathfrak{m}_a$이고, 진아이디얼 $\{0\}$은 이 점을 영점으로 갖습니다.
:::

:::check[f 와 g 가 k[X₁] 에서 서로소이면 어느 유한 확대체에서도 공통 영점이 없는가?]
그렇습니다. 서로소이면 $fh_1 + gh_2 = 1$인 $h_1$, $h_2$가 있으므로 (3)의 뒤 문장에 의해 공통 영점이 없습니다. 거꾸로 공통 영점이 어느 유한 확대체에도 없으면 (3)이 그런 $h_1$, $h_2$를 주므로 서로소입니다. 예를 들어 $X_1^2 + 1$과 $X_1^2 - 2$는 $\mathbb{Q}$ 위에서 그렇습니다.
:::
