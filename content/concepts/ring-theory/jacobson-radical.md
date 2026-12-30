---
title: 제이컵슨 근기
title_en: The Jacobson Radical
aliases: [제이콥슨 근기, 야코브슨 근기, 환의 제이컵슨 근기, 비가환환의 근기, Jacobson radical, radical of a ring]
kind: definition
field: ring-theory
msc: ["16N20"]
level: undergrad
summary: 모든 r에서 1 − rx가 왼쪽 역원을 갖는 원소 x를 모은 것을 환의 제이컵슨 근기라 한다. 양쪽 아이디얼이고, 오른쪽에서 정의해도 같은 집합이 나오며, 멱영인 원소로만 이루어진 한쪽 아이디얼을 모두 포함한다.
requires: [ring, field, center-and-opposite-ring, division-ring, tensor-algebra, polynomial-ring, degree-of-a-polynomial]
sources:
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/Jacobson/Radical.lean:46, :131, :133, :136; Mathlib/RingTheory/Jacobson/Ideal.lean:96, :291"
    checked: original
    note: "출처는 근기를 극대 왼쪽 아이디얼 전체의 교집합으로 정의하고, x 가 근기에 속하는 것이 모든 y 에서 zyx + z = 1 인 z 가 있다는 것과 같다고 진술한다. 이 항목은 그 원소의 조건을 정의로 삼고, 극대 왼쪽 아이디얼을 쓰지 않고 (1)–(4)를 증명한다. 두 정의를 잇는 정리는 환에 조건을 두어 다른 항목에서 진술한다. Ideal.lean:291 은 가환환에서만 말하는 것으로, 모든 y 에서 xy + 1 이 가역원이라는 조건이며 (5)의 (i)에 해당한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "2.5절, Definition 2.9, Proposition 2.10, Proposition 2.11 (i), p.26"
    checked: original
    note: "출처는 유한차원 대수에서만, 모든 기약 표현에서 0 으로 작용하는 원소의 집합으로 근기를 정의한다. 양쪽 아이디얼이라는 것이 (1)이다. Proposition 2.11 의 (i)은 멱영인 양쪽 아이디얼이 근기에 포함된다는 것이고 (4)의 둘째 문장에 해당한다. 출처는 단순가군에 작용하는 것으로 증명하고, 이 항목은 1 − x 의 역원을 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1 \ne 0$을 갖는 [[ring|환]]이라 하자. 가역원과 $x^{-1}$은 [[field|가역원과 체]]의 것이고, 왼쪽 역원과 오른쪽 역원은 [[division-ring|나눗셈환]]의 것이다. 왼쪽 아이디얼, 오른쪽 아이디얼, 양쪽 아이디얼, 반대환 $R^{\mathrm{op}}$는 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 것이다.

**제이컵슨 근기.** 모든 $r \in R$에서 $1 - rx$가 왼쪽 역원을 갖는 $x \in R$ 전체의 집합, 곧
$$
\begin{aligned}
&\operatorname{Jac}(R) = \{x \in R : \\
&\quad \text{모든 } r \in R \text{에 대하여} \\
&\quad u(1 - rx) = 1 \text{인} \\
&\quad u \in R \text{가 있다}\}
\end{aligned}
$$
를 $R$의 **제이컵슨 근기**(Jacobson radical)라 한다. 이 단원에서 근기라고만 하면 이것을 뜻한다.

**멱영.** $x \in R$의 거듭제곱 $x^n$은 $x$가 $n$개인 열의 [[tensor-algebra|유한 곱]]이다. $x^n = 0$인 자연수 $n$이 있을 때 $x$를 **멱영**(nilpotent)인 원소라 한다.

다음이 성립한다.

1. (양쪽 아이디얼) $\operatorname{Jac}(R)$은 $R$의 양쪽 아이디얼이고 $\operatorname{Jac}(R) \ne R$이다.
2. (가역원)
   - (i) $x \in \operatorname{Jac}(R)$이면 $1 - x$와 $1 + x$는 $R$의 가역원이다.
   - (ii) $L$이 $R$의 왼쪽 아이디얼이거나 오른쪽 아이디얼이라 하자. 모든 $x \in L$에서 $1 - x$가 가역원이면 $L \subseteq \operatorname{Jac}(R)$이다. 왼쪽 아이디얼 $L$에서는 모든 $x \in L$에서 $1 - x$가 왼쪽 역원을 갖기만 해도 $L \subseteq \operatorname{Jac}(R)$이다.
   - (iii) (좌우 대칭) $\operatorname{Jac}(R^{\mathrm{op}}) = \operatorname{Jac}(R)$이다. 곧 $x \in \operatorname{Jac}(R)$인 것은 정확히 모든 $r \in R$에서 $1 - xr$이 오른쪽 역원을 가질 때이다.
3. ($1 - ab$와 $1 - ba$) $a, b, v \in R$이라 하자. $v(1 - ba) = 1$이면 $(1 + avb)(1 - ab) = 1$이고, $(1 - ba)v = 1$이면 $(1 - ab)(1 + avb) = 1$이다. 따라서 $1 - ab$가 가역원인 것은 정확히 $1 - ba$가 가역원일 때이다.
4. (멱영) $x \in R$이 멱영이면 $1 - x$는 가역원이다. 모든 원소가 멱영인 $R$의 왼쪽 아이디얼과 오른쪽 아이디얼은 모두 $\operatorname{Jac}(R)$에 포함된다.
5. (가환환과 예)
   - (i) $R$이 가환환이면, $x \in \operatorname{Jac}(R)$인 것은 정확히 모든 $r \in R$에서 $1 - rx$가 가역원일 때이다.
   - (ii) $R$이 나눗셈환이면 $\operatorname{Jac}(R) = \{0\}$이다.
   - (iii) $\operatorname{Jac}(\mathbb{Z}) = \{0\}$이다. $k$가 체이면 [[polynomial-ring|다항식환]] $k[X]$에서 $\operatorname{Jac}(k[X]) = \{0\}$이다.
:::

:::english
Let $R$ be a ring with identity $1 \ne 0$. Units and $x^{-1}$ are those of the entry on units and fields, left inverses and right inverses are those of the entry on division rings, and left ideals, right ideals, two-sided ideals and the opposite ring $R^{\mathrm{op}}$ are those of the entry on the center and the opposite ring.

**The Jacobson radical.** The set of all $x \in R$ such that $1 - rx$ has a left inverse for every $r \in R$, that is,
$$
\begin{aligned}
&\operatorname{Jac}(R) = \{x \in R : \\
&\quad \text{for every } r \in R \\
&\quad \text{there is } u \in R \\
&\quad \text{with } u(1 - rx) = 1\},
\end{aligned}
$$
is called the **Jacobson radical** of $R$. In this unit the word radical alone means this set.

**Nilpotent elements.** The power $x^n$ of $x \in R$ is the finite product of the list consisting of $n$ copies of $x$. An element $x$ is **nilpotent** when there is a natural number $n$ with $x^n = 0$.

The following hold.

1. (Two-sided ideal) $\operatorname{Jac}(R)$ is a two-sided ideal of $R$, and $\operatorname{Jac}(R) \ne R$.
2. (Units)
   - (i) If $x \in \operatorname{Jac}(R)$, then $1 - x$ and $1 + x$ are units of $R$.
   - (ii) Let $L$ be a left ideal or a right ideal of $R$. If $1 - x$ is a unit for every $x \in L$, then $L \subseteq \operatorname{Jac}(R)$. For a left ideal $L$ it is enough that $1 - x$ has a left inverse for every $x \in L$.
   - (iii) (Left-right symmetry) $\operatorname{Jac}(R^{\mathrm{op}}) = \operatorname{Jac}(R)$. In other words, $x \in \operatorname{Jac}(R)$ exactly when $1 - xr$ has a right inverse for every $r \in R$.
3. ($1 - ab$ and $1 - ba$) Let $a, b, v \in R$. If $v(1 - ba) = 1$, then $(1 + avb)(1 - ab) = 1$, and if $(1 - ba)v = 1$, then $(1 - ab)(1 + avb) = 1$. Hence $1 - ab$ is a unit exactly when $1 - ba$ is a unit.
4. (Nilpotence) If $x \in R$ is nilpotent, then $1 - x$ is a unit. Every left ideal and every right ideal of $R$ all of whose elements are nilpotent is contained in $\operatorname{Jac}(R)$.
5. (Commutative rings and examples)
   - (i) If $R$ is commutative, then $x \in \operatorname{Jac}(R)$ exactly when $1 - rx$ is a unit for every $r \in R$.
   - (ii) If $R$ is a division ring, then $\operatorname{Jac}(R) = \{0\}$.
   - (iii) $\operatorname{Jac}(\mathbb{Z}) = \{0\}$. If $k$ is a field, then $\operatorname{Jac}(k[X]) = \{0\}$ in the polynomial ring $k[X]$.
:::

## 직관

환에서 $0$에 가깝다고 부를 만한 원소는 어떤 것일까요? 한 가지 답은 $1$에서 빼도 가역원이 남는 원소입니다. 다만 $x$ 하나만 보면 부족합니다. $x$에 환의 원소를 곱해 키운 $rx$를 $1$에서 빼도 역원이 있어야 합니다. 정의는 이 조건을 왼쪽 역원으로 적은 것입니다. $x$가 가역원이면 $r = x^{-1}$일 때 $1 - rx = 0$이므로 $x$는 근기에 속하지 않습니다.

정의는 왼쪽에서만 곱하고 왼쪽 역원만 요구합니다. 그런데도 결과는 좌우가 대칭입니다. 이것을 가능하게 하는 것이 (3)의 식입니다. $1 - ba$의 역원 $v$로 $1 - ab$의 역원 $1 + avb$를 바로 적을 수 있으므로, $x$를 왼쪽에서 곱하는 것과 오른쪽에서 곱하는 것을 바꿀 수 있습니다.

멱영인 원소는 역원을 눈으로 볼 수 있는 경우입니다. $x^n = 0$이면 $1 + x + \cdots + x^{n-1}$이 $1 - x$의 역원입니다. 그러나 멱영인 원소가 모두 근기에 속하는 것은 아닙니다. 멱영인 원소만으로 된 한쪽 아이디얼에 들어 있어야 합니다.

## 증명

:::idea
$u(1 - rx) = 1$이면 $u(1 - rx - rx') = 1 - (ur)x'$이다. 그래서 합에 대한 조건이 $x'$ 하나에 대한 조건으로 바뀐다. 오른쪽에서 곱하는 것은 $1 - ab$와 $1 - ba$의 관계로 처리한다.
:::

:::hint
$x \in \operatorname{Jac}(R)$이고 $u(1 - x) = 1$이면 $u = 1 + ux$이다. $u$ 자신에 정의를 다시 써 보라.
:::

:::hint
$xs$가 근기에 속하는지 보려면 $1 - r(xs) = 1 - (rx)s$를 $1 - s(rx)$와 견주어 보라.
:::

:::proof
$J = \operatorname{Jac}(R)$로 쓴다.

**3의 증명.** $v(1 - ba) = 1$이면
$$
\begin{aligned}
&(1 + avb)(1 - ab) \\
&\quad = 1 - ab + avb - avbab \\
&\quad = 1 - ab + av(1 - ba)b \\
&\quad = 1 - ab + ab = 1
\end{aligned}
$$
이다. $(1 - ba)v = 1$이면
$$
\begin{aligned}
&(1 - ab)(1 + avb) \\
&\quad = 1 - ab + avb - abavb \\
&\quad = 1 - ab + a(1 - ba)vb \\
&\quad = 1 - ab + ab = 1
\end{aligned}
$$
이다. $1 - ba$가 가역원이면 $v = (1 - ba)^{-1}$로 두 식을 모두 얻으므로 $1 - ab$도 가역원이다. $a$와 $b$를 바꾸면 거꾸로도 그렇다.

**1의 증명.** $1 - r0 = 1$이므로 $0 \in J$이다. $x \in J$, $s \in R$이라 하자. 모든 $r \in R$에서 $1 - r(sx) = 1 - (rs)x$는 왼쪽 역원을 가지므로 $sx \in J$이고, 특히 $-x \in J$이다.

$x, x' \in J$이고 $r \in R$이라 하자. $u(1 - rx) = 1$인 $u$를 잡으면
$$
u\bigl(1 - r(x + x')\bigr) = 1 - (ur)x'
$$
이고, $x' \in J$이므로 $w\bigl(1 - (ur)x'\bigr) = 1$인 $w$가 있다. 그러면 $wu$가 $1 - r(x + x')$의 왼쪽 역원이다. 따라서 $x + x' \in J$이고 $J$는 왼쪽 아이디얼이다.

$x \in J$, $s \in R$이라 하고 $r \in R$이라 하자. $1 - s(rx) = 1 - (sr)x$는 왼쪽 역원을 가지므로, (3)을 $a = rx$, $b = s$에 쓰면 $1 - r(xs) = 1 - (rx)s$도 왼쪽 역원을 갖는다. 따라서 $xs \in J$이고 $J$는 양쪽 아이디얼이다. $1 - 1 \cdot 1 = 0$이고 $u0 = 0 \ne 1$이므로 $1 \notin J$이다.

**2의 증명.** (i) $x \in J$라 하고 $u(1 - x) = 1$인 $u$를 잡자. $u = 1 - (-u)x$이므로 $u$는 왼쪽 역원을 갖는다. $u$는 오른쪽 역원 $1 - x$도 가지므로 [[division-ring|나눗셈환]]의 (2)의 (i)에 의해 $u$는 가역원이고 $u^{-1} = 1 - x$이다. 따라서 $1 - x$는 가역원이다. $-x \in J$이므로 $1 + x$도 그렇다.

(ii) $L$이 왼쪽 아이디얼이고 모든 $y \in L$에서 $1 - y$가 왼쪽 역원을 가진다고 하자. $x \in L$, $r \in R$이면 $rx \in L$이므로 $1 - rx$는 왼쪽 역원을 갖고 $x \in J$이다. $L$이 오른쪽 아이디얼이고 모든 $y \in L$에서 $1 - y$가 가역원이라 하자. $x \in L$, $r \in R$이면 $xr \in L$이므로 $1 - xr$은 가역원이고, (3)에 의해 $1 - rx$도 가역원이다. 따라서 $x \in J$이다.

(iii) 반대환 항목의 (3)의 (ii)와 (iii)에 의해 $R$과 $R^{\mathrm{op}}$는 가역원이 같고 양쪽 아이디얼이 같다. (1)과 (2)의 (i)에 의해 $J$는 $R^{\mathrm{op}}$의 왼쪽 아이디얼이고 모든 $x \in J$에서 $1 - x$가 $R^{\mathrm{op}}$의 가역원이므로, (ii)를 $R^{\mathrm{op}}$에 쓰면 $J \subseteq \operatorname{Jac}(R^{\mathrm{op}})$이다. $(R^{\mathrm{op}})^{\mathrm{op}} = R$이므로 반대쪽 포함도 성립한다. 둘째 문장은 $\operatorname{Jac}(R^{\mathrm{op}})$의 정의를 $R$의 곱으로 적은 것이다.

**4의 증명.** $x^n = 0$이고 $y = 1 + x + \cdots + x^{n-1}$이라 하면 $y(1 - x) = 1 - x^n = 1$이고 $(1 - x)y = 1$이다. 따라서 $1 - x$는 가역원이다. 둘째 문장은 이것과 (2)의 (ii)에서 나온다.

**5의 증명.** (i) 가환환에서는 왼쪽 역원이 곧 역원이다. (ii) 나눗셈환의 (6)에 의해 나눗셈환의 왼쪽 아이디얼은 $\{0\}$과 $R$뿐이고 $J \ne R$이다.

(iii) $\mathbb{Z}$의 가역원은 $1$과 $-1$뿐이다. $x$가 $0$이 아닌 정수이면 $1 - (3x)x = 1 - 3x^2 \le -2$이므로 $1 - (3x)x$는 가역원이 아니고 $x \notin \operatorname{Jac}(\mathbb{Z})$이다. $f \in k[X]$가 $0$이 아니면 [[degree-of-a-polynomial|다항식의 차수]]의 (6)과 (3)에 의해 $1 - Xf$의 차수는 $1 + \deg f \ge 1$이고, 같은 항목의 (7)에 의해 $1 - Xf$는 가역원이 아니다. 따라서 $f \notin \operatorname{Jac}(k[X])$이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_8$의 근기]
$\mathbb{Z}_8$에서 $[2], [4], [6], [0]$은 모두 멱영입니다. 이 네 원소는 아이디얼을 이루므로 (4)에 의해 근기에 포함됩니다. 나머지 네 원소 $[1], [3], [5], [7]$은 가역원이고, 가역원은 근기에 속하지 않습니다. 따라서 $\operatorname{Jac}(\mathbb{Z}_8) = \{[0], [2], [4], [6]\}$입니다.
:::

:::counterexample[멱영인 원소가 근기에 속하지 않는 예]
체 $k$ 위의 $M_{2 \times 2}(k)$에서 $E_{1,2}E_{1,2} = O$이므로 $E_{1,2}$는 멱영입니다. 그러나 $r = E_{2,1}$이면 $1 - rE_{1,2} = I_2 - E_{2,2} = E_{1,1}$이고, $uE_{1,1}$의 둘째 열은 언제나 $0$이므로 $uE_{1,1} = I_2$인 $u$는 없습니다. 따라서 $E_{1,2}$는 근기에 속하지 않습니다. $E_{1,2}$를 품는 왼쪽 아이디얼에는 $E_{2,2}$처럼 멱영이 아닌 원소가 있습니다.
:::

:::counterexample[$1 - x$가 가역원이라는 것만으로는 부족하다]
$\mathbb{Z}$에서 $x = 2$이면 $1 - x = -1$은 가역원입니다. 그러나 $r = 2$이면 $1 - rx = -3$은 가역원이 아니므로 $2$는 근기에 속하지 않습니다. 정의에서 모든 $r$을 곱해 보는 까닭입니다.
:::

## 확인 질문

:::check[멱등원 $e$가 $\operatorname{Jac}(R)$에 속하면 $e$는 무엇인가?]
$0$입니다. (2)의 (i)에 의해 $1 - e$는 가역원인데 $(1 - e)e = e - e = 0$입니다. 왼쪽에 $(1 - e)^{-1}$을 곱하면 $e = 0$입니다.
:::

:::check[$1 - ab$가 가역원이면 $1 - ba$의 역원은 어떻게 쓰이는가?]
$w = (1 - ab)^{-1}$이라 하면 (3)에서 $a$와 $b$를 바꾸어 $(1 - ba)^{-1} = 1 + bwa$입니다. 예를 들어 $\mathbb{Q}$에서 $a = 2$, $b = 3$이면 $w = -\frac{1}{5}$이고 $1 + bwa = 1 - \frac{6}{5} = -\frac{1}{5}$로 맞습니다.
:::
