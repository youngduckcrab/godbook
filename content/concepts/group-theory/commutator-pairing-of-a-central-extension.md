---
title: 중심 확대의 교환자 쌍
title_en: "The Commutator Pairing of a Central Extension"
aliases: [교환자 쌍, 아벨군의 중심 확대, commutator pairing, commutator form of a central extension]
kind: theorem
field: group-theory
msc: ["20J06", "20E22", "20F12"]
level: undergrad
summary: 아벨군의 중심 확대에서 두 원소의 교환자는 몫군에서의 값만으로 정해지고, 두 변수 각각에 관해 준동형인 함수를 준다. 이 함수는 인자계에서 두 변수를 바꾼 것을 뺀 것과 같고, 확대의 류에 관해 덧셈적이다. 가운데 군이 아벨군인 것은 정확히 이 함수가 0 일 때이다.
requires: [group, g-module, extension-with-abelian-kernel, commutator, commutator-subgroup, subgroup-examples, factor-set-of-an-extension, operations-on-extension-classes, group-homomorphism, homomorphism-through-a-quotient, cohomology-groups-of-a-group, groups-of-order-p-cubed, quaternion-group, dihedral-group]
proof: full
sources:
  - ref: hatui-singla-projective-representations
    loc: "3.2절, Example 3.2.4 pp.16–18; 6.1절, Example 6.1.5 pp.25–26"
    checked: original
    note: "출처는 ℤ/pℤ 위의 하이젠베르크 군을 ℤ/pℤ × ℤ/pℤ 의 중심 확대로 보고, 생성원의 교환자 z = [y, x] 와 단면 μ(aⁱbʲ) = xⁱyʲ 에서 μ(aⁱbʲ)μ(aᵏbˡ)μ(aⁱ⁺ᵏbʲ⁺ˡ)⁻¹ = zʲᵏ 을 얻는다. 예시 '하이젠베르크 군'은 체 F 위의 같은 군에서 (3)을 계산한 것이다. Example 6.1.5 는 원소가 여덟인 이면체군을 중심으로 나누어 ℤ/2ℤ × ℤ/2ℤ 의 중심 확대로 본다. 반례 '교환자 쌍이 같은 서로 다른 류'의 두 확대 가운데 하나와 같은 대상이다. 이 항목은 아벨군의 중심 확대 일반을 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$Q$가 [[group|아벨군]]이고(곱 표기로 쓴다) $A$가 자명한 [[g-module|Q-가군]]이라 하자. $(E, j, \pi)$가 $Q$의 $A$에 의한 [[extension-with-abelian-kernel|중심 확대]]라 하자. 교환자 $xyx^{-1}y^{-1}$과 교환자 전체의 집합 $\operatorname{Comm}(E)$는 [[commutator|교환자]]와 [[commutator-subgroup|교환자 부분군]]의 것이고, 중심 $Z(E)$는 [[subgroup-examples|부분군의 예와 교집합]]의 (5)의 것이다. 인자계 $f_s$와 확대의 류는 [[factor-set-of-an-extension|확대의 인자계]]의 것이고, 바에르 합은 [[operations-on-extension-classes|당긴 확대, 민 확대, 바에르 합]]의 (5)의 것이다. 다음이 성립한다. 아래에서 $q$, $q'$, $r$은 $Q$의 원소이다.

1. (교환자 쌍) 모든 $x, y \in E$에서
   $$
   \begin{aligned}
   &j\bigl(c_E(\pi(x), \pi(y))\bigr) \\
   &\quad = xyx^{-1}y^{-1}
   \end{aligned}
   $$
   인 함수 $c_E : Q \times Q \to A$가 정확히 하나 있다. 이것을 중심 확대 $(E, j, \pi)$의 **교환자 쌍**(commutator pairing)이라 한다. 여기에는 단면이 필요하지 않다.
2. (계산) $c_E(qq', r) = c_E(q, r) + c_E(q', r)$, $c_E(r, qq') = c_E(r, q) + c_E(r, q')$이고, $c_E(q, q) = 0$, $c_E(r, q) = -c_E(q, r)$이다. $k$, $l$이 정수이면 $c_E(q^k, r^l) = kl \cdot c_E(q, r)$이다. 특히 $q^m = e$이거나 $r^m = e$인 정수 $m$에 대하여 $m \cdot c_E(q, r) = 0$이다.
3. (인자계) $s$가 $(E, j, \pi)$의 단면이면
   $$
   c_E(q, r) = f_s(q, r) - f_s(r, q)
   $$
   이다.
4. (아벨군일 조건) $E$가 아벨군인 것은 정확히 $c_E$의 값이 모두 $0$일 때이다. $s$가 단면이면 이것은 모든 $q$, $r$에서 $f_s(q, r) = f_s(r, q)$라는 것과 같다.
5. (중심과 교환자)
   $$
   \begin{aligned}
   &Z(E) = \{x \in E : \\
   &\quad \text{모든 } r \in Q \text{에서} \\
   &\quad c_E(\pi(x), r) = 0\}
   \end{aligned}
   $$
   이고 $\operatorname{Comm}(E) = \{j(c_E(q, r)) : q, r \in Q\}$이다.
6. (류와의 관계)
   - (i) $(E', j', \pi')$이 $(E, j, \pi)$와 동치인 확대이면 $c_{E'} = c_E$이다.
   - (ii) $f \in Z^2(Q, A)$에 대하여 $(q, r)$을 $f(q, r) - f(r, q)$로 보내는 함수는 $[f]$만으로 정해진다. $[f]$를 이 함수로 보내는 것은 $H^2(Q, A)$에서 함수 $Q \times Q \to A$ 전체에 값마다의 덧셈을 준 군으로의 준동형이다. 단면을 갖는 중심 확대의 류 $[E]$는 $c_E$로 간다.
   - (iii) $(E_1, j_1, \pi_1)$, $(E_2, j_2, \pi_2)$가 단면을 갖는 $Q$의 $A$에 의한 중심 확대이고 $(E_3, j_3, \pi_3)$이 그 바에르 합이면, 모든 $q$, $r$에서 $c_{E_3}(q, r) = c_{E_1}(q, r) + c_{E_2}(q, r)$이다.
:::

:::english
Let $Q$ be an abelian group (written multiplicatively) and let $A$ be a trivial $Q$-module. Let $(E, j, \pi)$ be a central extension of $Q$ by $A$. The commutator $xyx^{-1}y^{-1}$ and the set $\operatorname{Comm}(E)$ of all commutators are those of the entries on commutators and the commutator subgroup, and $Z(E)$ is the center. The factor set $f_s$ and the class of an extension are those of the entry on factor sets, and the Baer sum is that of (5) of the entry on operations on extension classes. The following hold, where $q$, $q'$, $r$ are elements of $Q$.

1. (The commutator pairing) There is exactly one function $c_E : Q \times Q \to A$ with
   $$
   \begin{aligned}
   &j\bigl(c_E(\pi(x), \pi(y))\bigr) \\
   &\quad = xyx^{-1}y^{-1}
   \end{aligned}
   $$
   for all $x, y \in E$. It is called the **commutator pairing** of the central extension $(E, j, \pi)$. No section is needed here.
2. (Computation) $c_E(qq', r) = c_E(q, r) + c_E(q', r)$, $c_E(r, qq') = c_E(r, q) + c_E(r, q')$, $c_E(q, q) = 0$ and $c_E(r, q) = -c_E(q, r)$. If $k$, $l$ are integers, then $c_E(q^k, r^l) = kl \cdot c_E(q, r)$. In particular, $m \cdot c_E(q, r) = 0$ for every integer $m$ with $q^m = e$ or $r^m = e$.
3. (Factor sets) If $s$ is a section of $(E, j, \pi)$, then
   $$
   c_E(q, r) = f_s(q, r) - f_s(r, q).
   $$
4. (When $E$ is abelian) $E$ is abelian exactly when all values of $c_E$ are $0$. If $s$ is a section, this is the same as $f_s(q, r) = f_s(r, q)$ for all $q$, $r$.
5. (Center and commutators)
   $$
   \begin{aligned}
   &Z(E) = \{x \in E : c_E(\pi(x), r) = 0 \\
   &\qquad \text{for all } r \in Q\}
   \end{aligned}
   $$
   and $\operatorname{Comm}(E) = \{j(c_E(q, r)) : q, r \in Q\}$.
6. (Relation with the class)
   - (i) If $(E', j', \pi')$ is an extension equivalent to $(E, j, \pi)$, then $c_{E'} = c_E$.
   - (ii) For $f \in Z^2(Q, A)$, the function sending $(q, r)$ to $f(q, r) - f(r, q)$ is determined by $[f]$ alone. Sending $[f]$ to this function is a homomorphism from $H^2(Q, A)$ to the group of all functions $Q \times Q \to A$ with pointwise addition. The class $[E]$ of a central extension having a section goes to $c_E$.
   - (iii) If $(E_1, j_1, \pi_1)$, $(E_2, j_2, \pi_2)$ are central extensions of $Q$ by $A$ having sections and $(E_3, j_3, \pi_3)$ is their Baer sum, then $c_{E_3}(q, r) = c_{E_1}(q, r) + c_{E_2}(q, r)$ for all $q$, $r$.
:::

## 직관

$E$가 아벨군이 아닌 정도를 재는 것이 교환자입니다. 중심 확대에서 $Q$가 아벨군이면 교환자는 모두 $j(A)$에 들어가고, 원소를 $j(A)$의 원소만큼 바꾸어도 교환자는 그대로입니다. 바꾼 만큼이 중심에 있어서 교환자 안에서 지워지기 때문입니다. 그래서 $E$의 교환자는 $Q$의 두 원소에 대한 함수로 읽을 수 있습니다.

이 함수는 단면을 고르지 않고 정해집니다. 인자계 $f_s$는 단면을 바꾸면 $d^1h$만큼 변하지만, $Q$가 아벨군이고 작용이 자명하면 $d^1h$는 두 변수를 바꾸어도 값이 같습니다. $f_s(q, r) - f_s(r, q)$에서는 그 변화가 사라집니다.

(2)의 쌍준동형이라는 성질은 계산에 큰 도움이 됩니다. $Q$의 생성원끼리의 값만 알면 모든 값이 정해지고, $q^m = e$이면 값에 $m$을 곱해 $0$이 되어야 하므로 가능한 값도 많지 않습니다.

## 증명

:::idea
교환자가 $j(A)$에 들고 $j(A)$가 중심에 들어 있으므로, 교환자를 곱의 어느 자리로든 옮길 수 있다. 인자계로 적은 식은 $s(q)s(r)$과 $s(r)s(q)$를 견주어 얻는다.
:::

:::hint
(2)에서 $xx'$과 $y$의 교환자를 $x\,(x'yx'^{-1}y^{-1})\,y\,x^{-1}y^{-1}$로 적고 괄호 안의 것을 맨 앞으로 옮긴다.
:::

:::proof
$j(A) \subseteq Z(E)$이고 $j(A) = \operatorname{Ker} \pi$이다.

**(1)** $x, y \in E$라 하자. $Q$가 아벨군이므로 교환자의 (4)에 의해 $\pi(xyx^{-1}y^{-1}) = e$이고, $xyx^{-1}y^{-1} = j(c)$인 $c \in A$가 정확히 하나 있다. $\pi(x') = \pi(x)$, $\pi(y') = \pi(y)$이면 $x' = xj(a)$, $y' = yj(b)$인 $a, b \in A$가 있다. $j(a)$와 $j(b)$는 $E$의 모든 원소와 교환되므로
$$
\begin{aligned}
&x'y'x'^{-1}y'^{-1} \\
&\quad = xyx^{-1}y^{-1}\,j(a)j(b)j(a)^{-1}j(b)^{-1} \\
&\quad = xyx^{-1}y^{-1}
\end{aligned}
$$
이다. 따라서 $c$는 $\pi(x)$와 $\pi(y)$만으로 정해진다. $\pi$가 전사이므로 $c_E$는 $Q \times Q$ 전체에서 정해지고 하나뿐이다.

**(2)** $\pi(x) = q$, $\pi(x') = q'$, $\pi(y) = r$이라 하자. $x'yx'^{-1} = (x'yx'^{-1}y^{-1})y$이고 $x'yx'^{-1}y^{-1}$은 $j(A)$의 원소이므로 중심에 속한다. 따라서
$$
\begin{aligned}
&(xx')y(xx')^{-1}y^{-1} \\
&\quad = x\,(x'yx'^{-1}y^{-1})\,y\,x^{-1}y^{-1} \\
&\quad = (x'yx'^{-1}y^{-1})(xyx^{-1}y^{-1})
\end{aligned}
$$
이고 $c_E(qq', r) = c_E(q', r) + c_E(q, r)$이다. $xxx^{-1}x^{-1} = e$이므로 $c_E(q, q) = 0$이고, $(xyx^{-1}y^{-1})^{-1} = yxy^{-1}x^{-1}$이므로 $c_E(r, q) = -c_E(q, r)$이다. 앞의 둘에서
$$
\begin{aligned}
c_E(r, qq') &= -c_E(qq', r) \\
&= c_E(r, q) + c_E(r, q')
\end{aligned}
$$
이다. 곧 한 변수를 고정하면 $c_E$는 다른 변수에 관해 $Q$에서 $A$로의 준동형이다. [[group-homomorphism|군 준동형]]의 (3)에 의해 $c_E(q^k, r^l) = k \cdot c_E(q, r^l) = kl \cdot c_E(q, r)$이다. $q^m = e$이면 $m \cdot c_E(q, r) = c_E(e, r) = 0$이고, $r^m = e$일 때도 같다.

**(3)** $qr = rq$이므로 $s(q)s(r) = j(f_s(q, r))s(qr)$, $s(r)s(q) = j(f_s(r, q))s(qr)$이다. 교환자의 (1)에 의해
$$
\begin{aligned}
&s(q)s(r)s(q)^{-1}s(r)^{-1} \\
&\quad = \bigl(s(q)s(r)\bigr)\bigl(s(r)s(q)\bigr)^{-1} \\
&\quad = j\bigl(f_s(q, r) - f_s(r, q)\bigr)
\end{aligned}
$$
이고, $\pi(s(q)) = q$, $\pi(s(r)) = r$이므로 이것은 $j(c_E(q, r))$이다.

**(4)** 교환자의 (2)에 의해 $E$가 아벨군인 것은 정확히 모든 교환자가 $e$일 때이고, $j$가 단사이고 $\pi$가 전사이므로 이것은 $c_E$의 값이 모두 $0$이라는 것이다. 둘째 문장은 (3)에서 나온다.

**(5)** 교환자의 (2)에 의해 $x \in Z(E)$인 것은 정확히 모든 $y \in E$에서 $xyx^{-1}y^{-1} = e$일 때, 곧 모든 $y$에서 $c_E(\pi(x), \pi(y)) = 0$일 때이다. $\pi$가 전사이므로 $\pi(y)$는 $Q$의 모든 원소이다. 둘째 등식도 (1)의 등식과 $\pi$가 전사라는 것에서 나온다.

**(6)** (i) $\theta : E \to E'$이 동치라 하자. $x, y \in E$이면
$$
\begin{aligned}
&j'\bigl(c_E(\pi(x), \pi(y))\bigr) = \theta(xyx^{-1}y^{-1}) \\
&\quad = \theta(x)\theta(y)\theta(x)^{-1}\theta(y)^{-1} \\
&\quad = j'\bigl(c_{E'}(\pi'(\theta(x)), \pi'(\theta(y)))\bigr)
\end{aligned}
$$
이고 $\pi' \circ \theta = \pi$이다. $j'$이 단사이고 $\pi$가 전사이므로 $c_E = c_{E'}$이다. $(E', j', \pi')$은 아벨군을 핵으로 갖는 확대의 (3)의 (ii)와 (2)에 의해 중심 확대이다.

(ii) $f \in Z^2(Q, A)$에 대하여 $\tilde{f}(q, r) = f(q, r) - f(r, q)$라 하자. $f$를 $\tilde{f}$로 보내는 것은 준동형이다. 작용이 자명하므로 $h : Q \to A$에 대하여 $(d^1h)(q, r) = h(r) - h(qr) + h(q)$이고, $qr = rq$이므로 이것은 $(d^1h)(r, q)$와 같다. 곧 $f \in B^2(Q, A)$이면 $\tilde{f} = 0$이다. 따라서 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)에 의해 $[f]$를 $\tilde{f}$로 보내는 준동형이 있다. 마지막 문장은 (3)이다.

(iii) 당긴 확대, 민 확대, 바에르 합의 (5)에 의해 $[E_3] = [E_1] + [E_2]$이고, (ii)의 준동형으로 보내면 된다.
:::

## 예시와 반례

:::example[하이젠베르크 군]
$F$가 체이고 $Q$가 $F \times F$의 덧셈군, $A$가 $F$의 덧셈군이라 합시다. [[groups-of-order-p-cubed|위수 p³인 군]]의 (1)의 군 $\operatorname{UT}_3(F)$에서 $j(c) = u(0, 0, c)$, $\pi(u(a, b, c)) = (a, b)$로 두면 $u(a, b, c)u(a', b', c') = u(a + a', b + b', c + c' + ab')$이므로 이것은 $Q$의 $A$에 의한 확대이고, $u(0, 0, c)$는 모든 원소와 교환되므로 중심 확대입니다. 단면 $s(a, b) = u(a, b, 0)$의 인자계는 $f_s((a, b), (a', b')) = ab'$이고, (3)에 의해 교환자 쌍은
$$
c_E((a, b), (a', b')) = ab' - a'b
$$
입니다. 행렬식의 모양입니다. $(1, 0)$과 $(0, 1)$에서 값이 $1$이므로 이 군은 아벨군이 아닙니다.
:::

:::example[몫이 순환군인 중심 확대]
$Q$가 순환군이고 $\sigma$가 그 생성원이면 (2)에 의해 $c_E(\sigma^k, \sigma^l) = kl \cdot c_E(\sigma, \sigma) = 0$입니다. 따라서 순환군의 중심 확대는 모두 아벨군입니다. $Q$가 무한순환군이어도 그렇습니다.
:::

:::counterexample[교환자 쌍이 같은 서로 다른 류]
$Q = \mathbb{Z}_2 \times \mathbb{Z}_2$, $A = \mathbb{Z}_2$라 하고 $q = ([1], [0])$, $r = ([0], [1])$로 둡시다. [[quaternion-group|사원수군]]에서 $\pi(a) = q$, $\pi(b) = r$이고 핵이 $\{e, a^2\}$인 중심 확대와, [[dihedral-group|이면체군]] $D_4$에서 회전 $\rho$(그 항목의 $r$)와 반사 $s$에 대하여 $\pi(\rho) = q$, $\pi(s) = r$이고 핵이 $\{e, \rho^2\}$인 중심 확대를 생각합시다. $bab^{-1} = a^{-1}$에서 $aba^{-1}b^{-1} = a \cdot a = a^2$이고, $s\rho s^{-1} = \rho^{-1}$에서 $\rho s\rho^{-1}s^{-1} = \rho^2$입니다. 두 확대의 교환자 쌍은 모두 $(q, r)$에서 $[1]$이고, (2)에 의해 다른 값도 모두 같습니다. 그러나 $Q_8$과 $D_4$는 동형이 아니므로 두 류는 다릅니다. (6)의 (ii)의 준동형은 단사가 아닐 수 있습니다.
:::

:::counterexample[중심 확대가 아닌 경우]
$S_3$은 $\{e, \sigma\}$의 $\langle (1\ 2\ 3) \rangle$에 의한 확대이지만 중심 확대는 아닙니다. $r = (1\ 2\ 3)$, $t = (1\ 2)$라 하면 $trt^{-1}r^{-1} = r^{-2} = r$이고 $tet^{-1}e^{-1} = e$입니다. $r$와 $e$는 몫에서 같은 원소인데 $t$와의 교환자가 다릅니다. $\pi(x)$와 $\pi(y)$만으로는 교환자가 정해지지 않으므로 (1)의 함수가 없습니다.
:::

## 확인 질문

:::check[$Q$가 유한 아벨군이고 $A = \mathbb{Z}$이면 $c_E$는 무엇인가?]
$m = |Q|$이면 모든 $q \in Q$에서 $q^m = e$이므로 (2)에 의해 $m \cdot c_E(q, r) = 0$입니다. $\mathbb{Z}$에서 이것은 $c_E(q, r) = 0$을 뜻합니다. 따라서 유한 아벨군의 $\mathbb{Z}$에 의한 중심 확대는 모두 아벨군입니다.
:::

:::check[두 인자계 $f$, $f'$이 같은 확대의 두 단면에서 나왔고 $f$가 $f(q, r) = f(r, q)$를 만족하면 $f'$도 그런가?]
그렇습니다. (4)에 의해 두 조건은 모두 $E$가 아벨군이라는 것과 같습니다. $f' - f = d^1h$가 두 변수를 바꾸어도 값이 같다는 것으로 보아도 됩니다.
:::
