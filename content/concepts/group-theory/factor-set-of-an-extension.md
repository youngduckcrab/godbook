---
title: 확대의 인자계
title_en: "The Factor Set of an Extension"
aliases: [인자계, 확대의 류, 확대의 코호몰로지류, factor set, class of an extension, cohomology class of an extension]
kind: theorem
field: group-theory
msc: ["20J06", "20E22"]
level: undergrad
summary: 확대의 단면이 준동형에서 벗어나는 정도를 핵의 값으로 적은 함수가 인자계이다. 인자계는 2-코사이클이고, 단면을 바꾸면 2-코경계만큼 달라진다. 따라서 단면을 갖는 확대마다 2차 코호몰로지 군의 원소가 하나 정해진다. 이것을 확대의 류라 한다.
requires: [group, g-module, extension-with-abelian-kernel, group-cochain-complex, cohomology-groups-of-a-group, low-degree-cocycles]
proof: full
sources:
  - ref: hatui-singla-projective-representations
    loc: "1절, Definition 1.0.4 와 그 다음 문장 p.3; 1.1.3소절 p.6; 3절 첫머리 p.11, Lemma 3.0.3 의 증명 p.12; 3.2절, Theorem 3.2.1 의 증명 p.15"
    checked: original
    note: "출처의 Definition 1.0.4 는 값이 체의 곱셈군에 있고 작용이 자명한 정규화된 2-코사이클을 정의하고 'The 2-cocycles are classically called factor sets or multipliers.' 라고 적는다. 1.1.3소절과 3절 첫머리, Lemma 3.0.3 의 증명은 중심 확대의 단면 μ 에서 μ(x)μ(y)μ(xy)⁻¹ 을 만든다. (1)의 f_s 이다. 1.1.3소절은 지표 χ 를 합성한 류가 단면에 상관없다고 적는다. Theorem 3.2.1 의 증명은 중심 확대에서 (a₁s(g₁))(a₂s(g₂)) = (a₁a₂c(g₁, g₂))s(g₁g₂) 를 적는다. 작용이 자명할 때의 (2)이다. 이 항목은 작용이 자명하지 않은 경우까지 다룬다."
  - ref: chen-brauer-group-of-rational-numbers
    loc: "4.1절, Definition 4.1.5 p.20, Definition 4.1.9 p.22"
    checked: original
    note: "출처는 체의 갈루아 확대의 군 G 와 G-가군 L^× 에서 같은 등식을 만족하는 함수를 factor set 또는 cocycle 이라 부르고, μ_σ σ(μ_τ) μ_στ⁻¹ 꼴의 것을 coboundary 라 한다. (3)에서 두 단면의 인자계의 차이가 이 꼴이다."
  - ref: mathlib4-group-cohomology
    loc: "GroupTheory/GroupExtension/Basic.lean:50–53 (mul_inv_mem_range_inl), 60–63 (exists_eq_inl_mul), 70–73 (mul_mul_mul_inv_mem_range_inl), 80–84 (exists_mul_eq_inl_mul_mul)"
    checked: original
    note: "핵이 아벨군이라는 가정 없이, 두 단면의 값이 핵의 원소만큼 다르고 σ(g₁)σ(g₂)σ(g₁g₂)⁻¹ 이 핵에 든다는 것이다. (1)의 첫 문장과 (3)의 끝 문장에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$Q$가 [[group|군]]이고 $A$가 [[g-module|Q-가군]]이며 $(E, j, \pi)$가 $Q$의 $Q$-가군 $A$에 의한 [[extension-with-abelian-kernel|확대]]라 하자. 단면과 동치는 그 항목의 것이다. $C^1(Q, A)$, $C^2(Q, A)$와 $d^1$은 [[group-cochain-complex|군의 코사슬 복합체]]의 것이고, $Z^2(Q, A)$, $B^2(Q, A)$, $H^2(Q, A)$와 코호몰로지류 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이다. $s : Q \to E$가 $(E, j, \pi)$의 단면이라 하자. 단면은 $Q$가 유한군이면 언제나 있고, $Q$가 무한군이면 주어진 것으로 한다. 다음이 성립한다. 아래에서 $x$, $y$는 $Q$의 원소이고 $a$, $b$는 $A$의 원소이다.

1. (인자계) 모든 $x$, $y$에서
   $$
   s(x)s(y) = j(f_s(x, y))\,s(xy)
   $$
   인 함수 $f_s : Q \times Q \to A$가 정확히 하나 있다. 이것을 단면 $s$의 **인자계**(factor set)라 한다. $f_s \in Z^2(Q, A)$이다.
2. (곱의 식) $E$의 두 원소의 곱은
   $$
   \begin{aligned}
   &\bigl(j(a)s(x)\bigr)\bigl(j(b)s(y)\bigr) \\
   &\quad = j\bigl(a + xb + f_s(x, y)\bigr)\,s(xy)
   \end{aligned}
   $$
   이다.
3. (단면 바꾸기) 각 함수 $h : Q \to A$에 대하여 $s'(x) = j(h(x))s(x)$로 정한 $s'$은 단면이고 $f_{s'} = f_s + d^1h$이다. 곧
   $$
   \begin{aligned}
   &f_{s'}(x, y) = f_s(x, y) \\
   &\quad + x\,h(y) - h(xy) + h(x)
   \end{aligned}
   $$
   이다. 거꾸로 $(E, j, \pi)$의 단면은 모두 정확히 하나의 $h$에 대하여 이 꼴이다.
4. (확대의 류) 코호몰로지류 $[f_s] \in H^2(Q, A)$는 단면 $s$를 어떻게 잡아도 같다. 이것을 확대 $(E, j, \pi)$의 **류**(class of the extension)라 하고 $[E, j, \pi]$ 또는 줄여서 $[E]$로 쓴다. 단면의 인자계 전체의 집합은 $\{f \in Z^2(Q, A) : [f] = [E]\}$이다.
5. (특별한 단면)
   - (i) $f_s = 0$인 것은 정확히 $s$가 준동형일 때, 곧 $s$가 갈라짐일 때이다.
   - (ii) $s(e) = j(f_s(e, e))$이다. $f_s$가 [[low-degree-cocycles|정규화된 2-코사이클]]인 것은 정확히 $s(e) = e$일 때이다.
:::

:::english
Let $Q$ be a group, let $A$ be a $Q$-module, and let $(E, j, \pi)$ be an extension of $Q$ by the $Q$-module $A$. Sections and equivalence are those of the entry on extensions with abelian kernel. $C^1(Q, A)$, $C^2(Q, A)$ and $d^1$ are those of the entry on the cochain complex of a group; $Z^2(Q, A)$, $B^2(Q, A)$, $H^2(Q, A)$ and cohomology classes $[f]$ are those of the entry on cohomology groups. Let $s : Q \to E$ be a section of $(E, j, \pi)$. A section always exists if $Q$ is finite, and is assumed to be given if $Q$ is infinite. The following hold, where $x$, $y$ are elements of $Q$ and $a$, $b$ are elements of $A$.

1. (Factor sets) There is exactly one function $f_s : Q \times Q \to A$ with
   $$
   s(x)s(y) = j(f_s(x, y))\,s(xy)
   $$
   for all $x$, $y$. It is called the **factor set** of the section $s$. We have $f_s \in Z^2(Q, A)$.
2. (The product) The product of two elements of $E$ is
   $$
   \begin{aligned}
   &\bigl(j(a)s(x)\bigr)\bigl(j(b)s(y)\bigr) \\
   &\quad = j\bigl(a + xb + f_s(x, y)\bigr)\,s(xy).
   \end{aligned}
   $$
3. (Changing the section) For each function $h : Q \to A$, the function $s'$ given by $s'(x) = j(h(x))s(x)$ is a section, and $f_{s'} = f_s + d^1h$. That is,
   $$
   \begin{aligned}
   &f_{s'}(x, y) = f_s(x, y) \\
   &\quad + x\,h(y) - h(xy) + h(x).
   \end{aligned}
   $$
   Conversely, every section of $(E, j, \pi)$ is of this form for exactly one $h$.
4. (The class of an extension) The cohomology class $[f_s] \in H^2(Q, A)$ is the same for every choice of the section $s$. It is called the **class** of the extension $(E, j, \pi)$ and is written $[E, j, \pi]$, or $[E]$ for short. The set of all factor sets of sections is $\{f \in Z^2(Q, A) : [f] = [E]\}$.
5. (Special sections)
   - (i) $f_s = 0$ exactly when $s$ is a homomorphism, that is, when $s$ is a splitting.
   - (ii) $s(e) = j(f_s(e, e))$. The factor set $f_s$ is a normalized 2-cocycle exactly when $s(e) = e$.
:::

## 직관

두 자리 수를 더할 때의 받아올림이 인자계입니다. 일의 자리만 기억하기로 하고 일의 자리 $x$와 $y$를 더하면, 답의 일의 자리는 $x + y$를 $10$으로 나눈 나머지이고 올림 $0$이나 $1$이 따로 남습니다. 단면은 $Q$의 원소를 $E$에서 대표하는 약속이고, 대표끼리 곱하면 곱의 대표에서 $A$의 원소만큼 어긋납니다. 그 어긋남이 $f_s(x, y)$입니다.

$f_s$가 아무 함수나 되는 것은 아닙니다. $E$의 곱이 결합법칙을 만족하므로 세 대표를 곱할 때 어긋남의 총합이 묶는 순서에 상관없어야 하고, 이것이 2-코사이클 조건입니다. 대표를 다르게 뽑으면 $f_s$는 바뀌지만 바뀌는 양은 2-코경계입니다. 그래서 함수 $f_s$가 아니라 그 코호몰로지류가 확대 자체의 것이 됩니다. $f_s$가 $0$이 되도록 대표를 뽑을 수 있다는 것은 대표들이 $E$ 안에서 $Q$와 같은 곱셈을 한다는 뜻이고, 그것이 갈라짐입니다.

## 증명

:::idea
$s(x)s(y)$와 $s(xy)$는 $\pi$에 의한 값이 같으므로 $j(A)$의 원소만큼 다르다. $s(q)j(a) = j(qa)s(q)$로 $j(A)$의 원소를 모두 왼쪽으로 옮겨 적으면, 결합법칙은 2-코사이클 조건이 되고 단면을 바꾼 효과는 $d^1h$가 된다.
:::

:::hint
$s(x)s(y)s(z)$를 두 가지로 묶어 각각 $j(\cdots)s(xyz)$ 꼴로 적는다.
:::

:::proof
아벨군을 핵으로 갖는 확대의 (4)의 (iii)에 의해 $s(q)j(a) = j(qa)s(q)$이다. 이것을 계속 쓴다. $j$가 단사이므로, $j(a)s(q) = j(b)s(q)$이면 $a = b$이다.

**(1)** $\pi(s(x)s(y)s(xy)^{-1}) = xy(xy)^{-1} = e$이므로 $s(x)s(y)s(xy)^{-1} \in \operatorname{Ker} \pi = j(A)$이고, $j$가 단사이므로 $f_s(x, y)$가 정확히 하나로 정해진다. $f = f_s$로 쓰자. $x, y, z \in Q$이면
$$
\begin{aligned}
&\bigl(s(x)s(y)\bigr)s(z) \\
&\quad = j(f(x, y))\,s(xy)s(z) \\
&\quad = j\bigl(f(x, y) + f(xy, z)\bigr)s(xyz), \\
&s(x)\bigl(s(y)s(z)\bigr) \\
&\quad = s(x)\,j(f(y, z))\,s(yz) \\
&\quad = j(x f(y, z))\,s(x)s(yz) \\
&\quad = j\bigl(x f(y, z) + f(x, yz)\bigr)s(xyz)
\end{aligned}
$$
이다. 왼쪽 변이 같으므로 $x f(y, z) + f(x, yz) = f(xy, z) + f(x, y)$이고, 낮은 차수의 코사이클의 (2)에 의해 $f \in Z^2(Q, A)$이다.

**(2)** $s(x)j(b) = j(xb)s(x)$이므로 왼쪽 변은 $j(a)j(xb)s(x)s(y) = j(a + xb)\,j(f_s(x, y))\,s(xy)$이다.

**(3)** $\pi(s'(x)) = \pi(s(x)) = x$이므로 $s'$은 단면이다. (2)에 의해
$$
\begin{aligned}
&s'(x)s'(y) \\
&\ = j\bigl(h(x) + x\,h(y) + f_s(x, y)\bigr)s(xy)
\end{aligned}
$$
이고 $s(xy) = j(-h(xy))s'(xy)$이다. 따라서 $f_{s'}(x, y) = f_s(x, y) + x\,h(y) - h(xy) + h(x)$이고, 군의 코사슬 복합체의 (4)에 의해 이것은 $f_s + d^1h$의 값이다. 거꾸로 $s'$이 단면이면, 아벨군을 핵으로 갖는 확대의 (4)의 (ii)에 의해 각 $x$에 대하여 $s'(x) = j(a)s(x)$인 $a \in A$가 정확히 하나 있다. $h(x) = a$로 정한 $h$가 구하는 하나뿐인 함수이다.

**(4)** $s'$이 단면이면 (3)에 의해 $f_{s'} - f_s = d^1h$이므로, 군의 코호몰로지 군의 (1)의 (ii)에 의해 $[f_{s'}] = [f_s]$이다. 거꾸로 $f \in Z^2(Q, A)$이고 $[f] = [f_s]$이면 같은 (ii)에 의해 $f = f_s + d^1h$인 $h : Q \to A$가 있고, (3)에 의해 $f$는 단면 $s'(x) = j(h(x))s(x)$의 인자계이다.

**(5)** (i) $f_s = 0$이라는 것은 모든 $x$, $y$에서 $s(x)s(y) = s(xy)$라는 것이다.

(ii) (1)의 등식에서 $x = y = e$로 두면 $s(e)s(e) = j(f_s(e, e))s(e)$이고, 양변의 오른쪽에서 $s(e)$를 지우면 $s(e) = j(f_s(e, e))$이다. 낮은 차수의 코사이클의 (3)의 (i)에 의해 $f_s$가 정규화된 것은 정확히 $f_s(e, e) = 0$일 때이고, $j$가 단사이므로 이것은 $s(e) = e$와 같다.
:::

## 예시와 반례

:::example[받아올림]
$E = \mathbb{Z}$, $A = \mathbb{Z}$, $Q = \mathbb{Z}_{10}$이라 하고 $j(a) = 10a$, $\pi(x) = [x]$로 둡시다. $E$가 아벨군이므로 작용은 자명합니다. $0 \le i \le 9$인 정수 $i$에서 $s([i]) = i$로 정하면 단면이고, 그 인자계는 $0 \le i, k \le 9$에서
$$
f_s([i], [k]) =
\begin{cases}
0 & (i + k < 10) \\
1 & (i + k \ge 10)
\end{cases}
$$
입니다. 일의 자리끼리 더할 때의 받아올림입니다. 2-코사이클 조건은 한 자리 수 셋을 더할 때 올림의 합이 더하는 순서에 상관없다는 말입니다. 예컨대 $7$, $5$, $8$에서는 어느 쪽부터 더해도 올림의 합이 $2$입니다.
:::

:::example[원소가 넷인 순환군의 류]
$j([a]) = [2a]$, $\pi([x]) = [x]$인 확대 $1 \to \mathbb{Z}_2 \to \mathbb{Z}_4 \to \mathbb{Z}_2 \to 1$에서 $s([0]) = [0]$, $s([1]) = [1]$이면 $s([1]) + s([1]) = [2] = j([1])$이므로 $f_s([1], [1]) = [1]$이고 나머지 값은 $[0]$입니다. 단면을 $s'$으로 바꾸어 $f_{s'} = f_s + d^1h$가 되었다고 합시다. $([1], [1])$에서의 값과 $([0], [0])$에서의 값의 합을 보면
$$
\begin{aligned}
&(d^1h)([1], [1]) + (d^1h)([0], [0]) \\
&\quad = 2h([1]) - h([0]) + h([0]) = [0]
\end{aligned}
$$
이므로, 이 합은 단면을 바꾸어도 $[1]$입니다. 따라서 어떤 단면의 인자계도 $0$이 아니고, 이 확대의 류는 $0$이 아닙니다.
:::

:::counterexample[인자계가 될 수 없는 함수]
$Q = \{e, \sigma\}$가 $A = \mathbb{Z}_4$에 $\sigma a = -a$로 작용한다고 합시다. $f(\sigma, \sigma) = [1]$이고 나머지 값이 $[0]$인 함수 $f$는 $Q$의 $Q$-가군 $A$에 의한 어떤 확대의 인자계도 아닙니다. $f = f_s$라면 $s(e) = e$이고 $t = s(\sigma)$는 $t^2 = j([1])$을 만족합니다. $t$는 $t^2$과 교환되므로 $t\,j([1])\,t^{-1} = j([1])$입니다. 그런데 정하는 작용에 의해 $t\,j([1])\,t^{-1} = j(-[1])$이므로 $[1] = -[1]$이 되어 모순입니다. $f$는 2-코사이클이 아닙니다.
:::

## 확인 질문

:::check[$s(e) = e$인 단면 $s$에서 $s(x)^{-1}$은 $s(x^{-1})$과 얼마나 다른가?]
$s(x)s(x^{-1}) = j(f_s(x, x^{-1}))s(e) = j(f_s(x, x^{-1}))$이므로 $s(x)^{-1} = s(x^{-1})\,j(f_s(x, x^{-1}))^{-1}$입니다. $f_s(x, x^{-1}) = 0$이면 둘은 같습니다.
:::

:::check[$Q$의 원소가 하나이면 $f_s$와 확대의 류는 무엇인가?]
$f_s$는 값 $f_s(e, e)$ 하나로 정해지고, (5)의 (ii)에 의해 $s(e) = j(f_s(e, e))$입니다. $s(e) = e$로 바꾸면 인자계가 $0$이므로 $[E] = 0$입니다.
:::
