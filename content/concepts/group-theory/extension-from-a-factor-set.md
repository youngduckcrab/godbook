---
title: 인자계로 만든 확대
title_en: "The Extension Built from a Factor Set"
aliases: [인자계가 정하는 확대, 코사이클로 만든 군, extension defined by a cocycle, group built from a factor set]
kind: theorem
field: group-theory
msc: ["20J06", "20E22"]
level: undergrad
summary: 정규화된 함수 f 로 순서쌍의 곱을 반직곱의 곱에 f 의 값을 더한 것으로 정하면, 결합법칙이 성립하는 것은 정확히 f 가 2-코사이클일 때이다. 이때 순서쌍 전체는 군이고, 주어진 가군에 의한 확대이며, 표준적인 단면의 인자계가 f 이다. 단면을 갖는 확대는 모두 이런 확대와 동치이다.
requires: [group, cartesian-product, g-module, low-degree-cocycles, extension-with-abelian-kernel, factor-set-of-an-extension]
proof: full
sources:
  - ref: hatui-singla-projective-representations
    loc: "3.1절, Theorem 3.1.3 의 증명 p.14, Theorem 3.1.4 의 증명 p.15; 3.2절, Theorem 3.2.1 의 증명 p.15"
    checked: original
    note: "출처는 A 값의 2-코사이클 α 를 만든 뒤 'the central extension corresponding to the cocycle α' 를 잡아 쓴다. (3)에서 작용이 자명한 경우가 그 확대이다. Theorem 3.1.4 의 증명도 류에 대응하는 중심 확대를 같은 방식으로 쓴다. Theorem 3.2.1 의 증명에 나오는 두 원소 a₁s(g₁), a₂s(g₂) 의 곱의 식은 작용이 자명할 때 이 항목의 연산과 같다."
  - ref: chen-brauer-group-of-rational-numbers
    loc: "4.1절, Definition 4.1.5, Definition 4.1.6 과 그 뒤의 Remark p.20"
    checked: original
    note: "출처는 factor set γ 로 기호 u_σ 들의 L-계수 일차결합 전체에 곱을 주어 crossed product 라는 대수를 만들고, 이 대수가 결합법칙을 만족하는 것은 factor set 의 정의에서 나온다고 적는다. (1)과 같은 발상이다. 이 항목은 같은 등식으로 대수가 아니라 군을 만든다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$Q$가 [[group|군]]이고 $A$가 [[g-module|Q-가군]]이며, $f : Q \times Q \to A$가 모든 $x \in Q$에서 $f(e, x) = 0$이고 $f(x, e) = 0$인 함수라 하자. 2-코사이클 조건과 정규화된 2-코사이클은 [[low-degree-cocycles|낮은 차수의 코사이클]]의 것이고, $Q$-가군 $A$에 의한 확대, 단면, 확대의 동치와 $A \rtimes Q$는 [[extension-with-abelian-kernel|아벨군을 핵으로 갖는 확대]]의 것이며, 인자계와 확대의 류는 [[factor-set-of-an-extension|확대의 인자계]]의 것이다. [[cartesian-product|곱집합]] $A \times Q$ 위의 연산을
$$
\begin{aligned}
&(a, x)(b, y) \\
&\quad = \bigl(a + xb + f(x, y),\ xy\bigr)
\end{aligned}
$$
로 정하고, 이 연산을 준 집합을 $E(f)$로 쓰자. 다음이 성립한다.

1. (결합법칙) $E(f)$의 연산이 결합법칙을 만족하는 것은 정확히 $f$가 2-코사이클 조건을 만족할 때이다.
2. (군) $f$가 정규화된 2-코사이클이면 $E(f)$는 군이다. 항등원은 $(0, e)$이고 역원은
   $$
   \begin{aligned}
   &(a, x)^{-1} \\
   &\ = \bigl(-x^{-1}(a + f(x, x^{-1})),\ x^{-1}\bigr)
   \end{aligned}
   $$
   이다.
3. (확대) $f$가 정규화된 2-코사이클이라 하자. $j_f(a) = (a, e)$, $\pi_f(a, x) = x$로 정한 $(E(f), j_f, \pi_f)$는 $Q$의 $Q$-가군 $A$에 의한 확대이다. $s_f(x) = (0, x)$로 정한 $s_f : Q \to E(f)$는 $s_f(e) = e$인 단면이고, 그 인자계는 $f$이다. 따라서 $[E(f)] = [f]$이다. 모든 $a \in A$, $x \in Q$에서 $(a, x) = j_f(a)s_f(x)$이다.
4. (값이 $0$인 경우) $f$의 값이 모두 $0$이면 $E(f)$는 반직곱 $A \rtimes Q$와 같은 군이다.
5. (모든 확대가 이 꼴이다) $(E, j, \pi)$가 $Q$의 $Q$-가군 $A$에 의한 확대이고 $s$가 $s(e) = e$인 단면이라 하자. $f_s$가 $s$의 인자계이면, $\Phi(a, x) = j(a)s(x)$로 정한 $\Phi : E(f_s) \to E$는 확대 $(E(f_s), j_{f_s}, \pi_{f_s})$와 $(E, j, \pi)$의 동치이다.
:::

:::english
Let $Q$ be a group, let $A$ be a $Q$-module, and let $f : Q \times Q \to A$ be a function with $f(e, x) = 0$ and $f(x, e) = 0$ for all $x \in Q$. The 2-cocycle condition and normalized 2-cocycles are those of the entry on cocycles in low degrees; extensions by the $Q$-module $A$, sections, equivalence of extensions and $A \rtimes Q$ are those of the entry on extensions with abelian kernel; factor sets and the class of an extension are those of the entry on factor sets. Define an operation on the product set $A \times Q$ by
$$
\begin{aligned}
&(a, x)(b, y) \\
&\quad = \bigl(a + xb + f(x, y),\ xy\bigr)
\end{aligned}
$$
and write $E(f)$ for this set with this operation. The following hold.

1. (Associativity) The operation of $E(f)$ is associative exactly when $f$ satisfies the 2-cocycle condition.
2. (The group) If $f$ is a normalized 2-cocycle, then $E(f)$ is a group. Its identity is $(0, e)$, and inverses are given by
   $$
   \begin{aligned}
   &(a, x)^{-1} \\
   &\ = \bigl(-x^{-1}(a + f(x, x^{-1})),\ x^{-1}\bigr).
   \end{aligned}
   $$
3. (The extension) Let $f$ be a normalized 2-cocycle. With $j_f(a) = (a, e)$ and $\pi_f(a, x) = x$, $(E(f), j_f, \pi_f)$ is an extension of $Q$ by the $Q$-module $A$. The function $s_f : Q \to E(f)$ given by $s_f(x) = (0, x)$ is a section with $s_f(e) = e$, and its factor set is $f$. Hence $[E(f)] = [f]$. We have $(a, x) = j_f(a)s_f(x)$ for all $a \in A$, $x \in Q$.
4. (The zero function) If all values of $f$ are $0$, then $E(f)$ is the same group as the semidirect product $A \rtimes Q$.
5. (Every extension has this form) Let $(E, j, \pi)$ be an extension of $Q$ by the $Q$-module $A$ and let $s$ be a section with $s(e) = e$. If $f_s$ is the factor set of $s$, then $\Phi : E(f_s) \to E$ given by $\Phi(a, x) = j(a)s(x)$ is an equivalence between the extensions $(E(f_s), j_{f_s}, \pi_{f_s})$ and $(E, j, \pi)$.
:::

## 직관

인자계의 식을 거꾸로 읽는 것입니다. 단면 $s$가 있는 확대에서 $j(a)s(x)$를 순서쌍 $(a, x)$로 적으면 곱은 $(a + xb + f_s(x, y), xy)$가 되었습니다. 이제 확대를 모르는 채로 함수 $f$만 가지고 순서쌍의 곱을 이 식으로 정해 봅니다. 그러면 군이 되는지가 문제인데, 걸리는 것은 결합법칙 하나이고 (1)은 그것이 정확히 2-코사이클 조건이라고 말합니다.

$f = 0$이면 반직곱입니다. $f$는 반직곱의 곱셈에 더해 주는 보정값이고, 그 보정값 때문에 $(0, x)$들의 집합이 더는 부분군이 아닐 수 있습니다. 정규화된 $f$만 쓰는 까닭은 계산을 줄이기 위해서입니다. 정규화하면 항등원이 $(0, e)$이고 $A$가 $(a, e)$들로 들어갑니다.

## 증명

:::idea
세 원소의 곱을 두 순서로 계산하면 첫 성분의 차이가 2-코사이클 조건의 양변의 차이와 같다. 항등원과 역원은 식에 대입해 확인한다.
:::

:::hint
역원의 식은 $(a, x)(b, x^{-1}) = (0, e)$를 $b$에 관해 푼 것이다.
:::

:::proof
G-가군의 (2)의 계산 법칙을 쓴다.

**(1)** $(a, x), (b, y), (c, z) \in A \times Q$라 하자. $\bigl((a, x)(b, y)\bigr)(c, z)$의 둘째 성분은 $xyz$이고 첫째 성분은
$$
\begin{aligned}
&\bigl(a + xb + f(x, y)\bigr) \\
&\quad + (xy)c + f(xy, z)
\end{aligned}
$$
이다. $(a, x)\bigl((b, y)(c, z)\bigr)$의 둘째 성분도 $xyz$이고 첫째 성분은
$$
\begin{aligned}
&a + x\bigl(b + yc + f(y, z)\bigr) + f(x, yz) \\
&\quad = a + xb + (xy)c \\
&\qquad + x f(y, z) + f(x, yz)
\end{aligned}
$$
이다. 두 원소가 같은 것은 정확히 $f(x, y) + f(xy, z) = x f(y, z) + f(x, yz)$일 때이고, 이 등식에는 $a$, $b$, $c$가 들어 있지 않다. 따라서 결합법칙은 모든 $x, y, z \in Q$에서 이 등식이 성립한다는 것, 곧 2-코사이클 조건과 같다.

**(2)** (1)에 의해 연산은 결합법칙을 만족한다. $f(e, y) = 0$, $f(x, e) = 0$이므로 $(0, e)(b, y) = (b, y)$이고 $(a, x)(0, e) = (a + x0, x) = (a, x)$이다. 곧 $(0, e)$는 항등원이다. $b = -x^{-1}(a + f(x, x^{-1}))$이면 $xb = -(a + f(x, x^{-1}))$이므로
$$
\begin{aligned}
&(a, x)(b, x^{-1}) \\
&\ = \bigl(a + xb + f(x, x^{-1}),\ e\bigr) = (0, e)
\end{aligned}
$$
이다. 따라서 모든 원소 $g$에 $gh = (0, e)$인 $h$가 있다. 이 $h$에도 $hk = (0, e)$인 $k$가 있고, 결합법칙에 의해 $g = g(hk) = (gh)k = k$이므로 $hg = (0, e)$이다. 곧 $h$는 $g$의 역원이다.

**(3)** $f(e, e) = 0$이므로 $j_f(a)j_f(b) = (a + b, e)$이고 $j_f$는 단사인 준동형이다. $\pi_f$는 둘째 성분을 읽는 전사인 준동형이고 핵은 $\{(a, e) : a \in A\} = j_f(A)$이다. 따라서 $(E(f), j_f, \pi_f)$는 확대이다. $\pi_f(s_f(x)) = x$이므로 $s_f$는 단면이고 $s_f(e) = (0, e)$는 항등원이다. 계산하면
$$
\begin{aligned}
s_f(x)j_f(a) &= (xa + f(x, e),\ x) \\
&= (xa,\ x), \\
j_f(a)s_f(x) &= (a + f(e, x),\ x) \\
&= (a,\ x), \\
s_f(x)s_f(y) &= (f(x, y),\ xy)
\end{aligned}
$$
이다. 둘째 등식에서 $a$를 $xa$로 바꾼 것과 첫째 등식을 견주면 $s_f(x)j_f(a) = j_f(xa)s_f(x)$이다. 곧 $s_f(x)\,j_f(a)\,s_f(x)^{-1} = j_f(xa)$이고, 아벨군을 핵으로 갖는 확대의 (1)의 등식에 원소 $s_f(x)$를 넣으면 이 확대가 정하는 작용이 주어진 작용임을 안다. 셋째 등식과 둘째 등식에 의해 $s_f(x)s_f(y) = j_f(f(x, y))s_f(xy)$이고 $s_f$의 인자계는 $f$이다.

**(4)** $f = 0$이면 연산은 $(a, x)(b, y) = (a + xb, xy)$이고, 이것은 아벨군을 핵으로 갖는 확대의 (5)의 $A \rtimes Q$의 연산이다.

**(5)** $s(e) = e$이므로 확대의 인자계의 (1)과 (5)의 (ii)에 의해 $f_s$는 정규화된 2-코사이클이고, $E(f_s)$는 (3)의 확대이다. 확대의 인자계의 (2)에 의해
$$
\begin{aligned}
&\Phi(a, x)\Phi(b, y) \\
&\quad = j\bigl(a + xb + f_s(x, y)\bigr)s(xy) \\
&\quad = \Phi\bigl((a, x)(b, y)\bigr)
\end{aligned}
$$
이므로 $\Phi$는 준동형이다. $\Phi(j_{f_s}(a)) = j(a)s(e) = j(a)$이고 $\pi(\Phi(a, x)) = x = \pi_{f_s}(a, x)$이다.
:::

## 예시와 반례

:::example[보정값 하나로 만든 순환군]
$Q = \{e, \sigma\}$가 $A = \mathbb{Z}_2$에 자명하게 작용하고, $f(\sigma, \sigma) = [1]$이며 나머지 값이 $[0]$이라 합시다. $E(f)$에서 $(0, \sigma)$의 제곱은 $([1], e)$이고 이것은 항등원이 아니므로 $(0, \sigma)$의 위수는 $4$입니다. $f$는 2-코사이클 조건을 만족합니다. 세 변수 가운데 하나가 $e$이면 양변이 저절로 같고, $(\sigma, \sigma, \sigma)$에서는 양변이 모두 $[1]$입니다. 따라서 $E(f)$는 원소가 $4$개인 순환군입니다. $f$를 $0$으로 바꾸면 $\mathbb{Z}_2 \times Q$가 되고 여기에는 위수가 $4$인 원소가 없습니다.
:::

:::example[받아올림으로 만든 정수]
$n$이 자연수이고 $\mathbb{Z}_n$이 $\mathbb{Z}$에 자명하게 작용한다고 합시다. $0 \le i, k \le n - 1$에서 $i + k < n$이면 $f([i], [k]) = 0$, $i + k \ge n$이면 $f([i], [k]) = 1$로 정합니다. $f$는 확대 $1 \to \mathbb{Z} \to \mathbb{Z} \to \mathbb{Z}_n \to 1$, $j(a) = na$에서 단면 $s([i]) = i$의 인자계입니다. (5)에 의해 $(a, [i])$를 $na + i$로 보내는 함수는 $E(f)$에서 $\mathbb{Z}$로의 동형사상입니다. $a$는 정수를 $n$으로 나눈 몫, $i$는 나머지이고, $E(f)$의 연산은 나눗셈의 결과만 가지고 정수를 더하는 방법입니다.
:::

:::counterexample[코사이클이 아니면 결합법칙이 깨진다]
$Q = \{e, \sigma\}$가 $A = \mathbb{Z}_4$에 $\sigma a = -a$로 작용하고 $f(\sigma, \sigma) = [1]$이며 나머지 값이 $[0]$이라 합시다. $t = (0, \sigma)$로 두면
$$
\begin{aligned}
(tt)t &= ([1], e)(0, \sigma) = ([1], \sigma), \\
t(tt) &= (0, \sigma)([1], e) = (-[1], \sigma)
\end{aligned}
$$
이고 $[1] \ne -[1]$입니다.
:::

:::counterexample[정규화하지 않은 코사이클]
$A$가 자명한 $Q$-가군이고 $a_0 \in A$가 $0$이 아니며 $f$의 값이 모두 $a_0$이라 합시다. $f$는 정규화되지 않은 2-코사이클입니다. 같은 식 $(a, x)(b, y) = (a + b + a_0, xy)$로 곱을 정하면 $(0, e)(b, y) = (b + a_0, y)$이므로 $(0, e)$는 항등원이 아닙니다. 항등원은 $(-a_0, e)$입니다. (2)의 식은 정규화된 $f$에 대한 것입니다.
:::

## 확인 질문

:::check[정규화된 2-코사이클 $f$에 대하여 $E(f)$가 아벨군인 것은 언제인가?]
$(a, x)(b, y) = (b, y)(a, x)$는 $xy = yx$이고 $a + xb + f(x, y) = b + ya + f(y, x)$라는 것입니다. $x = e$로 두면 $a = ya$이므로 작용이 자명해야 하고, 그러면 $f(x, y) = f(y, x)$가 남습니다. 따라서 $Q$가 아벨군이고 작용이 자명하며 모든 $x$, $y$에서 $f(x, y) = f(y, x)$일 때입니다.
:::

:::check[$A$와 $Q$가 유한군이면 $E(f)$의 원소는 몇 개인가?]
집합으로 $A \times Q$이므로 $|A| \cdot |Q|$개입니다. $f$를 바꾸어도 개수는 같고 곱셈만 달라집니다.
:::
