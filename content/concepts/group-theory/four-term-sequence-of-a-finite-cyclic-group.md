---
title: 유한 순환군의 네 항 완전열
title_en: The Four-Term Exact Sequence of a Finite Cyclic Group
aliases: [네 항 완전열, 순환군의 주기 완전열, four-term exact sequence, periodic resolution of a cyclic group]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 유한 순환군 G 의 생성원을 하나 고르면, 가군 A 에서 시작해 함수로 만든 쌍대유도 가군 두 개를 거쳐 다시 A 로 끝나는 완전열이 생긴다. 가운데 사상은 함수에서 그 함수를 생성원만큼 옮긴 것을 빼는 것이다. 그래서 차원 이동에 쓰는 몫 A↑ 와 핵 A↓ 가 G-동형이 되고, 생성원을 바꾸면 그 동형이 정해진 방식으로 달라진다.
requires: [cyclic-subgroup, g-module, coinduced-module-of-functions, dimension-shifting, exact-sequence-of-modules, sum-over-a-finite-set-in-an-abelian-group, group-basic-properties, first-isomorphism-theorem, order-of-cyclic-subgroup, finite-sums-in-a-ring]
proof: full
sources:
  - ref: class-field-theory-lean
    loc: "FiniteCyclic/UpDown.lean:63 (map₁), 82 (map₁_ker), 145–219 (map₂_range), 221 (map₁_comp_compLeft), 356 (exact_periodSeq₁), 371 (exact_periodSeq₂), 384 (upIsoDown); IndCoind/Finite.lean:163, 196"
    checked: original
    note: "출처의 map₁ 은 함수 f 를 x 에서의 값이 f(x) − f(σ⁻¹x) 인 함수로 보낸다. 출처는 함수의 가군에 (gf)(x) = g f(xg) 인 작용을 주고 A 의 원소를 상수함수로 넣는다. 이 항목은 작용이 (gf)(x) = f(xg) 이고 a 를 x 에서의 값이 xa 인 함수로 넣으므로 둘째 항에 σ 가 붙는다. 출처도 map₂_range 의 증명에서 풀이를 유한 합으로 적으며, 이 항목은 e 에서의 값이 0 인 풀이를 고른다. (4)는 출처의 upIsoDown 이다."
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.4절, Proposition 2.15 의 증명 p.22"
    checked: original
    note: "출처는 군환 Z[G] 의 완전열 0 → Z → Z[G] → Z[G] → Z → 0 에 가군을 텐서곱해 네 항 완전열을 얻고, 가운데 사상은 σ − 1 을 곱하는 것이다. 이 항목은 텐서곱 대신 G 에서 A 로의 함수의 가군을 쓰고, 가운데 사상의 부호가 출처와 반대이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 유한군인 [[cyclic-subgroup|순환군]]이고 $\sigma$가 그 생성원이며 $e$가 항등원, $n = |G|$라 하자. 그러면 $G$의 원소는 $0 \le i \le n - 1$인 정수 $i$에 대한 $\sigma^i$이고 이들은 서로 다르다. $A$가 [[g-module|G-가군]]이라 하자. $M_G(A)$, $\iota_A$, $p_A$, $M_G(w)$는 [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]의 것이고, $A^{\uparrow}$, $\pi_A$, $A^{\downarrow}$는 [[dimension-shifting|차원 이동]]의 것이다. 완전하다는 것은 아벨군을 $\mathbb{Z}$-가군으로 본 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다.

**옮기는 함수와 차.** $f \in M_G(A)$에 대하여 $S_\sigma f, D_\sigma f \in M_G(A)$를 모든 $x \in G$에서
$$
\begin{aligned}
(S_\sigma f)(x) &= \sigma\,f(\sigma^{-1}x), \\
(D_\sigma f)(x) &= f(x) - \sigma\,f(\sigma^{-1}x)
\end{aligned}
$$
로 정한다. 곧 $D_\sigma f = f - S_\sigma f$이다.

다음이 성립한다.

1. (준동형) $S_\sigma$는 $M_G(A)$에서 $M_G(A)$로의 $G$-동형사상이고 $D_\sigma$는 $G$-준동형이다. $p_A \circ S_\sigma = p_A$이고 $D_\sigma \circ \iota_A = 0$이다.
2. (네 항 완전열) 다음은 완전열이다.
   $$
   \begin{aligned}
   0 &\to A \xrightarrow{\ \iota_A\ } M_G(A) \\
   &\xrightarrow{\ D_\sigma\ } M_G(A) \xrightarrow{\ p_A\ } A \to 0
   \end{aligned}
   $$
   또 $k \in \operatorname{Ker} p_A$이면 $f(e) = 0$이고 $D_\sigma f = k$인 $f \in M_G(A)$가 정확히 하나 있고, 그것은 $0 \le i \le n - 1$인 정수 $i$마다
   $$
   f(\sigma^i) = \sum_{j=1}^{i} \sigma^{i-j}\,k(\sigma^j)
   $$
   인 함수이다.
3. (자연성) $A'$이 $G$-가군이고 $w : A \to A'$이 $G$-준동형이면 $M_G(w) \circ D_\sigma = D_\sigma \circ M_G(w)$이다. 오른쪽의 $D_\sigma$는 $A'$으로 만든 것이다.
4. ($A^{\uparrow}$와 $A^{\downarrow}$) 모든 $f \in M_G(A)$에서 $\bar{D}_\sigma(\pi_A(f)) = D_\sigma f$인 함수 $\bar{D}_\sigma : A^{\uparrow} \to A^{\downarrow}$가 정확히 하나 있고, $\bar{D}_\sigma$는 $G$-동형사상이다.
5. (생성원을 바꾸기) $k \ge 0$이 정수이고 $\sigma^k$도 $G$의 생성원이라 하자. $M_G(A)$에서 $S_\sigma$를 $j$번 합성한 것을 $S_\sigma^j$로 쓰고($S_\sigma^0$은 항등함수) $T = \sum_{j=0}^{k-1} S_\sigma^j$라 하면
   $$
   D_{\sigma^k} = T \circ D_\sigma
   $$
   이다. $T(A^{\downarrow}) \subseteq A^{\downarrow}$이고, $T$를 제한한 $G$-준동형 $T : A^{\downarrow} \to A^{\downarrow}$에 대하여 $\bar{D}_{\sigma^k} = T \circ \bar{D}_\sigma$이다.
:::

:::english
Let $G$ be a finite cyclic group with generator $\sigma$ and identity $e$, and let $n = |G|$. Then the elements of $G$ are the $\sigma^i$ for integers $i$ with $0 \le i \le n - 1$, and these are distinct. Let $A$ be a $G$-module. The notation $M_G(A)$, $\iota_A$, $p_A$, $M_G(w)$ is that of the entry on the coinduced module of functions, and $A^{\uparrow}$, $\pi_A$, $A^{\downarrow}$ are those of the entry on dimension shifting. Exactness is that of modules, with abelian groups regarded as $\mathbb{Z}$-modules.

**The shift and the difference.** For $f \in M_G(A)$ define $S_\sigma f, D_\sigma f \in M_G(A)$ by
$$
\begin{aligned}
(S_\sigma f)(x) &= \sigma\,f(\sigma^{-1}x), \\
(D_\sigma f)(x) &= f(x) - \sigma\,f(\sigma^{-1}x)
\end{aligned}
$$
for all $x \in G$. That is, $D_\sigma f = f - S_\sigma f$.

The following hold.

1. (Homomorphisms) $S_\sigma$ is a $G$-isomorphism from $M_G(A)$ to $M_G(A)$, and $D_\sigma$ is a $G$-homomorphism. We have $p_A \circ S_\sigma = p_A$ and $D_\sigma \circ \iota_A = 0$.
2. (The four-term exact sequence) The following sequence is exact.
   $$
   \begin{aligned}
   0 &\to A \xrightarrow{\ \iota_A\ } M_G(A) \\
   &\xrightarrow{\ D_\sigma\ } M_G(A) \xrightarrow{\ p_A\ } A \to 0
   \end{aligned}
   $$
   Moreover, if $k \in \operatorname{Ker} p_A$, there is exactly one $f \in M_G(A)$ with $f(e) = 0$ and $D_\sigma f = k$, and it is the function with
   $$
   f(\sigma^i) = \sum_{j=1}^{i} \sigma^{i-j}\,k(\sigma^j)
   $$
   for every integer $i$ with $0 \le i \le n - 1$.
3. (Naturality) If $A'$ is a $G$-module and $w : A \to A'$ is a $G$-homomorphism, then $M_G(w) \circ D_\sigma = D_\sigma \circ M_G(w)$. The $D_\sigma$ on the right is the one made from $A'$.
4. ($A^{\uparrow}$ and $A^{\downarrow}$) There is exactly one function $\bar{D}_\sigma : A^{\uparrow} \to A^{\downarrow}$ with $\bar{D}_\sigma(\pi_A(f)) = D_\sigma f$ for all $f \in M_G(A)$, and $\bar{D}_\sigma$ is a $G$-isomorphism.
5. (Changing the generator) Let $k \ge 0$ be an integer such that $\sigma^k$ is also a generator of $G$. Write $S_\sigma^j$ for the $j$-fold composite of $S_\sigma$ on $M_G(A)$ ($S_\sigma^0$ is the identity) and put $T = \sum_{j=0}^{k-1} S_\sigma^j$. Then
   $$
   D_{\sigma^k} = T \circ D_\sigma.
   $$
   We have $T(A^{\downarrow}) \subseteq A^{\downarrow}$, and for the restricted $G$-homomorphism $T : A^{\downarrow} \to A^{\downarrow}$ we have $\bar{D}_{\sigma^k} = T \circ \bar{D}_\sigma$.
:::

## 직관

순환군의 원소를 원 위에 $e, \sigma, \sigma^2, \dots$로 늘어놓고, 자리마다 $A$의 원소를 하나씩 올려놓은 것이 $M_G(A)$의 원소입니다. $D_\sigma f$는 자리마다 "여기의 값에서, 바로 앞자리의 값을 $\sigma$로 옮긴 것을 뺀 것"입니다. 수열의 차분과 같습니다.

차분이 $0$인 함수는 $f(x) = \sigma f(\sigma^{-1}x)$이므로 $e$에서의 값 하나로 모두 정해집니다. 그 함수가 $\iota_A(a)$입니다. 이것이 네 항 완전열의 왼쪽입니다.

이번에는 $k$가 주어졌을 때 차분이 $k$인 $f$를 찾아봅시다. $f(e) = 0$에서 시작해 한 자리씩 $k$를 더해 나가면 값이 차례로 정해집니다. 그런데 자리가 원 위에 있으므로 한 바퀴를 돌아 $e$로 오면 처음의 $0$과 맞아야 합니다. 그때까지 쌓인 양이 바로 $p_A(k)$입니다. 곧 $p_A(k) = 0$이 풀 수 있는 정확한 조건입니다. 이것이 오른쪽입니다.

수직선 위였다면 돌아올 일이 없으므로 조건도 없었을 것입니다. 무한 순환군의 코호몰로지는 $2$차부터 사라지는데 유한 순환군에서는 그렇지 않을 수 있는 까닭을 이 한 바퀴에서 찾을 수 있습니다.

## 증명

:::idea
$D_\sigma f = 0$과 $D_\sigma f = k$를 $f(\sigma^i)$에 대한 점화식으로 보고 $i = 0$부터 차례로 푼다. $i = n$에서 처음으로 돌아올 때 맞아야 하는 조건이 $p_A(k) = 0$이다.
:::

:::hint
$D_\sigma f = k$는 모든 $i$에서 $f(\sigma^i) = k(\sigma^i) + \sigma f(\sigma^{i-1})$이라는 것이다. $f(\sigma^0) = 0$에서 $f(\sigma^2)$까지 적어 본다.
:::

:::hint
생성원을 바꿀 때는 $1 - S^k$를 $1 - S$로 나눈다.
:::

:::proof
$G$의 원소에 관한 첫 문장은 [[order-of-cyclic-subgroup|순환 부분군의 위수]]의 (1)이다.

**(1)** $f \in M_G(A)$, $g, x \in G$이면
$$
\begin{aligned}
(g(S_\sigma f))(x) &= (S_\sigma f)(xg) \\
&= \sigma\,f(\sigma^{-1}xg) \\
&= \sigma\,(gf)(\sigma^{-1}x) \\
&= (S_\sigma(gf))(x)
\end{aligned}
$$
이고, $S_\sigma$는 값마다의 합을 지키므로 $G$-준동형이다. $f$를 각 $x$에서의 값이 $\sigma^{-1}f(\sigma x)$인 함수로 보내는 것이 $S_\sigma$의 역함수이다. $D_\sigma = i_{M_G(A)} - S_\sigma$이므로 G-가군의 (4)에 의해 $D_\sigma$도 $G$-준동형이다.

$x = \sigma y$로 바꾸어 더하면([[group-basic-properties|군의 기본 성질]]의 (10)과 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3))
$$
\begin{aligned}
p_A(S_\sigma f) &= \sum_{x \in G} x^{-1}\sigma\,f(\sigma^{-1}x) \\
&= \sum_{y \in G} y^{-1}\sigma^{-1}\sigma\,f(y) \\
&= p_A(f)
\end{aligned}
$$
이다. $a \in A$이면 $\sigma\,\iota_A(a)(\sigma^{-1}x) = \sigma\sigma^{-1}xa = xa$이므로 $S_\sigma(\iota_A(a)) = \iota_A(a)$이고 $D_\sigma(\iota_A(a)) = 0$이다.

**(2)** $\iota_A$는 함수로 만든 쌍대유도 가군의 (6)의 (i)에 의해 단사이고, $p_A$는 그 (7)에 의해 전사이다. (1)에 의해 $D_\sigma \circ \iota_A = 0$이고 $p_A \circ D_\sigma = p_A - p_A \circ S_\sigma = 0$이다.

$D_\sigma f = 0$이면 모든 $x$에서 $f(x) = \sigma f(\sigma^{-1}x)$이고, $i$에 대한 귀납법으로 $f(\sigma^i) = \sigma^if(e)$이다. 곧 $f = \iota_A(f(e))$이다. 따라서 $\operatorname{Ker} D_\sigma = \iota_A(A)$이다.

$k \in \operatorname{Ker} p_A$라 하자. $f(e) = 0$이고 $D_\sigma f = k$이면 $1 \le i \le n - 1$에서 $f(\sigma^i) = k(\sigma^i) + \sigma f(\sigma^{i-1})$이고, $i$에 대한 귀납법으로 진술의 식이 나온다. 따라서 그런 $f$는 많아야 하나이다. 거꾸로 $f$를 진술의 식으로 정하자. $i = 0$이면 합이 비어 있으므로 $f(e) = 0$이다. $1 \le i \le n - 1$이면
$$
\begin{aligned}
&\sigma f(\sigma^{i-1}) + k(\sigma^i) \\
&\quad = \sum_{j=1}^{i-1} \sigma^{i-j}\,k(\sigma^j) + k(\sigma^i) \\
&\quad = f(\sigma^i)
\end{aligned}
$$
이므로 $(D_\sigma f)(\sigma^i) = k(\sigma^i)$이다. $x = e = \sigma^n$에서는 $\sigma^{-1}e = \sigma^{n-1}$이고 $\sigma^n = e$이므로
$$
\begin{aligned}
&\sigma f(\sigma^{n-1}) + k(e) \\
&\quad = \sum_{j=1}^{n-1} \sigma^{n-j}\,k(\sigma^j) + k(\sigma^n) \\
&\quad = \sum_{j=1}^{n} (\sigma^j)^{-1}\,k(\sigma^j) \\
&\quad = p_A(k) = 0
\end{aligned}
$$
이다. 따라서 $(D_\sigma f)(e) = 0 - \sigma f(\sigma^{n-1}) = k(e)$이고 $D_\sigma f = k$이다. 특히 $\operatorname{Ker} p_A$는 $D_\sigma$의 상이다.

**(3)** $x \in G$이면 $w(f(x) - \sigma f(\sigma^{-1}x)) = w(f(x)) - \sigma w(f(\sigma^{-1}x))$이다.

**(4)** (2)에 의해 $\operatorname{Ker} D_\sigma = \iota_A(A)$이고 $D_\sigma$의 상은 $\operatorname{Ker} p_A = A^{\downarrow}$이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (1)에 의해 진술의 $\bar{D}_\sigma$가 정확히 하나 있고 군의 동형사상이다. G-가군의 (3)의 (iii)에 의해 $\bar{D}_\sigma$는 $G$-준동형이다.

**(5)** $j$에 대한 귀납법으로 $(S_\sigma^jf)(x) = \sigma^jf(\sigma^{-j}x)$이므로 $S_{\sigma^k} = S_\sigma^k$이다. $S_\sigma^j$는 덧셈을 지키므로
$$
\begin{aligned}
T(D_\sigma f) &= \sum_{j=0}^{k-1} \bigl(S_\sigma^jf - S_\sigma^{j+1}f\bigr) \\
&= f - S_\sigma^kf = D_{\sigma^k}f
\end{aligned}
$$
이다. 가운데 등식은 [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (vi)이고, $k = 0$이면 양쪽이 $0$이다. (1)에 의해 $p_A(S_\sigma^jf) = p_A(f)$이므로 $p_A(Tf) = k \cdot p_A(f)$이고 $T(A^{\downarrow}) \subseteq A^{\downarrow}$이다. $T$는 $G$-준동형의 합이므로 $G$-준동형이다. $\bar{D}_{\sigma^k}(\pi_A(f)) = D_{\sigma^k}f = T(\bar{D}_\sigma(\pi_A(f)))$이고 $\pi_A$는 전사이므로 마지막 등식이 성립한다.
:::

## 예시와 반례

:::example[원소가 둘인 군]
$G = \{e, \sigma\}$이면 $M_G(A)$의 원소를 두 값의 쌍 $(f(e), f(\sigma))$로 적을 수 있습니다. 그러면
$$
\begin{aligned}
\iota_A(a) &= (a, \sigma a), \\
D_\sigma(b, c) &= (b - \sigma c,\ c - \sigma b), \\
p_A(b, c) &= b + \sigma c
\end{aligned}
$$
입니다. $D_\sigma(b, c) = (0, 0)$이면 $c = \sigma b$이므로 $(b, c) = \iota_A(b)$입니다. $b + \sigma c = 0$이면 $(b, c) = (-\sigma c, c) = D_\sigma(0, c)$입니다. (2)의 식에서 $f(\sigma) = k(\sigma)$라는 것과 같습니다.
:::

:::example[원소가 셋인 군이 자명하게 작용할 때]
$G = \{e, \sigma, \sigma^2\}$이 $\mathbb{Z}$에 자명하게 작용하고 $k(e) = -5$, $k(\sigma) = 2$, $k(\sigma^2) = 3$이라 합시다. $p_{\mathbb{Z}}(k) = 0$이고, (2)의 식은 $f(e) = 0$, $f(\sigma) = 2$, $f(\sigma^2) = 2 + 3 = 5$입니다. $e$에서 $f(e) - f(\sigma^2) = -5 = k(e)$로 한 바퀴가 맞습니다.

$k(e)$를 $-4$로 바꾸면 $p_{\mathbb{Z}}(k) = 1$입니다. $\sigma$와 $\sigma^2$에서 맞춘 $f$는 $f(e) - f(\sigma^2) = -5$이므로 $e$에서 $k$와 맞지 않습니다.
:::

:::counterexample[생성원이 아닌 원소로 만든 차]
$G = \{e, \sigma, \sigma^2, \sigma^3\}$이 원소가 넷인 순환군이고 $\tau = \sigma^2$이라 합시다. $D_\tau f$를 $f(x) - \tau f(\tau^{-1}x)$로 정해도 $G$-준동형이지만, $A \ne \{0\}$이면 핵은 $\iota_A(A)$보다 큽니다. $f(e) = a$, $f(\tau) = \tau a$이고 $f(\sigma) = f(\sigma^3) = 0$인 함수는 $D_\tau f = 0$이지만, $a \ne 0$이면 $f(\sigma) = 0 \ne \sigma a$이므로 $\iota_A(A)$의 원소가 아닙니다.
:::

:::counterexample[생성원을 바꾼 동형사상]
$G = \{e, \sigma, \sigma^2\}$이 $\mathbb{Z}$에 자명하게 작용하고 $f(e) = 1$, $f(\sigma) = f(\sigma^2) = 0$이라 합시다. $D_\sigma f$의 값은 $e, \sigma, \sigma^2$에서 차례로 $1, -1, 0$이고 $D_{\sigma^2}f$의 값은 $1, 0, -1$입니다. 따라서 $\bar{D}_\sigma \ne \bar{D}_{\sigma^2}$입니다. $S_\sigma$는 값을 한 자리 뒤로 옮기므로 $S_\sigma(D_\sigma f)$의 값은 $0, 1, -1$이고, 둘을 더하면 $1, 0, -1$이 되어 (5)와 맞습니다.
:::

## 확인 질문

:::check[$G = \{e\}$이면 네 항 완전열은 어떻게 되는가?]
$\sigma = e$이므로 $D_\sigma = 0$이고, $M_G(A)$를 $A$와 같게 보면 $\iota_A$와 $p_A$는 항등함수입니다. $A^{\uparrow}$와 $A^{\downarrow}$는 모두 원소가 하나입니다.
:::

:::check[$k \in \operatorname{Ker} p_A$일 때 $D_\sigma f = k$인 $f$는 모두 몇 개인가?]
$A$가 유한집합이면 $|A|$개입니다. $f(e) = 0$인 해 하나에 $\operatorname{Ker} D_\sigma = \iota_A(A)$의 원소를 더한 것이 모든 해이고 $\iota_A$는 단사입니다. $A$가 무한집합이면 해도 무한히 많습니다.
:::
