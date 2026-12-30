---
title: 모스 함수는 많다
title_en: "Morse Functions Are Abundant"
aliases: ["모스 함수의 존재", "모스 함수의 조밀성", "접그래디언트", "existence of Morse functions", "tangential gradient"]
kind: theorem
field: low-dimensional-topology
msc: ["57R70", "57R35"]
level: undergrad
summary: "다양체 위의 어떤 매끄러운 함수도 작은 일차함수를 더하면 모스 함수가 된다. 더한 함수의 임계점이 비퇴화인지는 점과 법벡터의 쌍의 다양체에서 정한 사상의 정칙점인지와 같고, 사드 정리에 의해 좋은 일차함수는 조밀하다. 콤팩트이면 좋은 일차함수는 열린집합을 이루고 모스 함수로 고르게 근사할 수 있다."
requires: [nondegenerate-critical-point, tangent-vector-field-on-a-manifold, derivative-of-a-map-between-manifolds, smooth-map-on-a-subset, local-parametrization-of-a-manifold, vector-fields-and-forms, orthogonal-projection, tubular-neighbourhood-theorem, regular-value-of-a-smooth-map, dense-subset, compact-space, tangent-fields-with-nondegenerate-zeros, tangent-space-of-a-manifold, positive-definite-matrix, differentiation-rules-in-rn, injective-iff-surjective-equal-dimension, sard-theorem-for-manifolds, extreme-value-theorem-for-compact-spaces, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "Lemma 5.34, Theorem 5.35, p. 118; Corollary 5.36, p. 119; Lemma 5.37 과 Theorem 5.35 의 증명, p. 119–120; Theorem 5.39, p. 121; 그래디언트, p. 22, p. 56"
    checked: original
    note: "출처의 Theorem 5.35 는 콤팩트 다양체 위의 함수에 일차함수를 더해 모스 함수가 되는 일차함수 전체가 조밀한 열린집합이라는 것이다. 증명은 유클리드 공간의 공에서 미분을 값으로 갖는 사상에 사드 정리를 쓴 뒤(Lemma 5.37) 유한 개의 그래프 매개화로 옮긴다. 이 항목은 좌표로 나누지 않고 법벡터의 집합 위의 사상 하나에 사드 정리를 한 번 쓴다. 출처에서 이 방법은 한 점까지의 거리의 제곱이 모스 함수가 되는 점이 조밀하다는 Theorem 5.39 의 증명 줄거리에 나온다. 거기서는 점과 법벡터를 더하는 사상의 정칙값을 쓴다. 콤팩트일 때 모스 함수 전체가 열린집합이라는 Lemma 5.34 는 (5)의 (i)에, f = 0 인 경우를 따로 적은 Corollary 5.36 (1)은 (4)의 끝에 해당한다. 접그래디언트는 출처 p. 56 의 그래디언트에서 리만 계량을 ℝᴺ 의 내적의 제한으로 잡은 것이다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Lemma 2.1.3, p. 18; 그 증명, p. 19"
    checked: original
    note: "Lemma 2.1.3 은 더해서 모스 함수가 되지 않는 일차함수 전체가 측도 0 이라는 것이고, 콤팩트를 가정하지 않는다. 열린집합에서는 편도함수를 성분으로 갖는 사상의 정칙값을 쓰고, 일반의 경우는 좌표로 덮어 옮긴다. 예 '세제곱 함수를 기울이기'는 출처 p. 18 의 예와 같은 함수이다."
  - ref: martelli-geometric-topology
    loc: "9.2.4 Alexander theorem, Lemma 9.2.9 와 증명, p.275"
    checked: original
    note: "공간 안의 닫힌 곡면을 아주 조금 돌리면 높이 함수가 모스 함수가 된다는 것을, 가우스 사상의 정칙값이 조밀하다는 사드 정리로 보인다. 돌리는 대신 높이를 재는 방향을 바꾸는 것으로 보면 f = 0 인 (4)를 곡면에서 말한 것이고, 출처는 길이가 1 인 방향만 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
비퇴화 임계점과 모스 함수는 [[nondegenerate-critical-point|비퇴화 임계점과 모스 지수]], 매끄러운 접벡터장과 $v_a(p) = \operatorname{proj}_{T_pM}a$, 옮긴 벡터장은 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 것이고, 실숫값 함수의 미분 $d_pf : T_pM \to \mathbb{R}$는 [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]], 매끄러운 연장은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 그래디언트 $\operatorname{grad} F$는 [[vector-fields-and-forms|벡터장과 형식]], $\operatorname{proj}$는 [[orthogonal-projection|직교사영]]의 것이다. 법벡터의 집합 $E(M) = \{p \frown w : p \in M,\ w \in (T_pM)^\perp\}$은 [[tubular-neighbourhood-theorem|콤팩트 다양체의 관 근방]]의 것이고, 그 (1)에 의해 $N$차원 다양체이다. 정칙점과 정칙값은 [[regular-value-of-a-smooth-map|정칙점과 정칙값]], 조밀한 부분집합은 [[dense-subset]]의 것이다.

$N$은 자연수, $m$은 $0$ 이상인 정수, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체이고, $f : M \to \mathbb{R}$는 매끄럽다. $M$은 공집합이어도 되고, (5)에서만 콤팩트라고 가정한다. $a \in \mathbb{R}^N$에 대하여
$$
f_a(x) = f(x) + \langle a, x \rangle
$$
로 정한 매끄러운 함수를 $f_a : M \to \mathbb{R}$로 쓴다. $f_{0_{\mathbb{R}^N}} = f$이다.

**접그래디언트.** $p \in M$마다, 모든 $h \in T_pM$에서
$$
d_pf(h) = \langle g, h \rangle
$$
인 $g \in T_pM$이 아래 (1)에 의해 정확히 하나 있다. 이것을 $f$의 $p$에서의 **접그래디언트**(tangential gradient)라 하고 $\operatorname{grad}_M f(p)$로 쓴다.

다음이 성립한다.

1. (접그래디언트의 성질) 조건을 만족하는 $g$는 $p$마다 정확히 하나 있고, $\operatorname{grad}_M f$는 $M$ 위의 매끄러운 접벡터장이다.
   - (i) $p$가 $f$의 임계점인 것은 정확히 $\operatorname{grad}_M f(p) = 0_{\mathbb{R}^N}$일 때이다.
   - (ii) $F$가 $f$의 $p$ 근방에서의 매끄러운 연장이면 $\operatorname{grad}_M f(p) = \operatorname{proj}_{T_pM} \operatorname{grad} F(p)$이다.
   - (iii) $a \in \mathbb{R}^N$이면 $\operatorname{grad}_M f_a = \operatorname{grad}_M f + v_a$이다. $\beta$가 실수이면 $\operatorname{grad}_M (\beta f) = \beta\operatorname{grad}_M f$이다.
   - (iv) $m \ge 1$이고 $\psi : U \to \mathbb{R}^N$이 $M$의 $m$차원 국소 매개화라 하자. $x \in U$에서 $(i, j)$ 성분이 $\langle \partial_i\psi(x), \partial_j\psi(x) \rangle$인 행렬을 $G(x)$라 하고, $\operatorname{grad}_M f$를 $\psi$로 옮긴 벡터장을 $c : U \to \mathbb{R}^m$이라 하면, $G(x)$는 양의 정부호이고
     $$
     \begin{aligned}
     &G(x)\,c(x) = \bigl(\partial_1(f \circ \psi)(x), \\
     &\quad \dots, \partial_m(f \circ \psi)(x)\bigr)
     \end{aligned}
     $$
     이다.
2. (임계점과 역상) $\pi_f : E(M) \to \mathbb{R}^N$을
   $$
   \pi_f(p \frown w) = w - \operatorname{grad}_M f(p)
   $$
   로 정하면 $\pi_f$는 매끄럽다. $a \in \mathbb{R}^N$, $p \in M$일 때 $p$가 $f_a$의 임계점인 것은 정확히 $a + \operatorname{grad}_M f(p) \in (T_pM)^\perp$일 때이다. $p$를 $p \frown (a + \operatorname{grad}_M f(p))$로 보내는 것은 $f_a$의 임계점 전체에서 $\pi_f^{-1}(a)$로의 전단사이다.
3. (비퇴화와 정칙점) $p$가 $f_a$의 임계점이라 하자. $p$가 $f_a$의 비퇴화 임계점인 것은 정확히 $p \frown (a + \operatorname{grad}_M f(p))$가 $\pi_f$의 정칙점일 때이다. 따라서 $f_a$가 모스 함수인 것은 정확히 $a$가 $\pi_f$의 정칙값일 때이다.
4. (조밀하다) $f_a$가 모스 함수인 $a$ 전체의 집합은 $\mathbb{R}^N$에서 조밀하다. 곧 모든 $b \in \mathbb{R}^N$과 모든 양수 $\varepsilon$에 대하여, $\lVert a - b \rVert < \varepsilon$이고 $f_a$가 모스 함수인 $a \in \mathbb{R}^N$이 있다. 특히 $f = 0$으로 두면, $x$에서의 값이 $\langle a, x \rangle$인 함수가 $M$ 위의 모스 함수인 $a$가 조밀하게 있다. 따라서 $M$ 위에는 모스 함수가 있다.
5. (콤팩트일 때) $M$이 [[compact-space|콤팩트]]라 하자.
   - (i) (4)의 집합은 $\mathbb{R}^N$의 열린집합이기도 하다. 따라서 $f$가 모스 함수이면 양수 $\delta$가 있어 $\lVert a \rVert < \delta$인 모든 $a$에서 $f_a$는 모스 함수이다.
   - (ii) (고른 근사) 모든 양수 $\varepsilon$에 대하여, $f_a$가 모스 함수이고 모든 $x \in M$에서 $\lvert f_a(x) - f(x) \rvert < \varepsilon$인 $a \in \mathbb{R}^N$이 있다.
   - (iii) $f_a$가 모스 함수이면 그 임계점은 유한 개이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be an $m$-manifold, possibly empty or noncompact, let $f : M \to \mathbb{R}$ be smooth, and put $f_a(x) = f(x) + \langle a, x \rangle$ for $a \in \mathbb{R}^N$. The **tangential gradient** $\operatorname{grad}_M f(p)$ is the unique $g \in T_pM$ with $d_pf(h) = \langle g, h \rangle$ for all $h \in T_pM$.

1. $\operatorname{grad}_M f$ is well defined and is a smooth tangent vector field on $M$.
   - (i) Its zeros are the critical points of $f$.
   - (ii) If $F$ is a smooth extension of $f$ near $p$, then $\operatorname{grad}_M f(p) = \operatorname{proj}_{T_pM}\operatorname{grad} F(p)$.
   - (iii) $\operatorname{grad}_M f_a = \operatorname{grad}_M f + v_a$ and $\operatorname{grad}_M(\beta f) = \beta\operatorname{grad}_M f$ for real $\beta$.
   - (iv) If $m \ge 1$, $\psi$ is a local parametrization, $G(x)$ is the Gram matrix of the $\partial_i\psi(x)$ and $c$ is $\operatorname{grad}_M f$ transported by $\psi$, then $G(x)$ is positive definite and $G(x)c(x)$ is the vector of partial derivatives of $f \circ \psi$ at $x$.
2. The map $\pi_f : E(M) \to \mathbb{R}^N$, $\pi_f(p \frown w) = w - \operatorname{grad}_M f(p)$, is smooth. The point $p$ is critical for $f_a$ if and only if $a + \operatorname{grad}_M f(p) \in (T_pM)^\perp$, and sending $p$ to $p \frown (a + \operatorname{grad}_M f(p))$ is a bijection from the critical points of $f_a$ onto $\pi_f^{-1}(a)$.
3. A critical point $p$ of $f_a$ is nondegenerate if and only if the corresponding point of $E(M)$ is a regular point of $\pi_f$. So $f_a$ is a Morse function if and only if $a$ is a regular value of $\pi_f$.
4. The set of $a$ for which $f_a$ is a Morse function is dense in $\mathbb{R}^N$. In particular $\langle a, x \rangle$ is a Morse function on $M$ for a dense set of $a$, so $M$ carries a Morse function.
5. Let $M$ be compact.
   - (i) The set in (4) is also open. If $f$ is a Morse function, so is $f_a$ for all sufficiently small $a$.
   - (ii) For every $\varepsilon > 0$ there is an $a$ such that $f_a$ is a Morse function and $\lvert f_a(x) - f(x) \rvert < \varepsilon$ on $M$.
   - (iii) If $f_a$ is a Morse function, it has finitely many critical points.
:::

## 직관

넓은 쟁반에 물을 얇게 부었다고 합시다. 쟁반의 바닥에 평평한 데가 있으면 물이 고이는 자리가 한 점으로 정해지지 않습니다. 쟁반을 아주 조금만 기울이면 물은 한쪽으로 흘러 뚜렷한 자리에 모입니다. 함수에 일차함수 $\langle a, x \rangle$를 더하는 것은 이렇게 살짝 기울이는 일입니다. 퇴화 임계점은 우연히 평평해진 자리이고, 거의 어느 쪽으로 기울여도 그 우연이 깨집니다.

기울이는 방향 $a$를 하나 정하면 임계점은 "함수의 접그래디언트와 $a$를 더한 것이 다양체에 수직인 점"입니다. 그 수직인 벡터를 $w$라 하면 $a = w - \operatorname{grad}_M f(p)$이므로, 점 $p$와 법벡터 $w$를 보고 $a$를 읽는 사상 $\pi_f$가 생깁니다. 이 사상의 역상이 임계점의 목록이고, 목록의 점이 $\pi_f$의 정칙점이면 $a$를 조금 움직일 때 그 임계점도 매끄럽게 따라 움직입니다. $f = 0$이면 $\pi_f$는 법벡터를 그대로 읽는 사상이고, [[tangent-fields-with-nondegenerate-zeros|영점이 모두 비퇴화인 접벡터장]]에서 상수 벡터의 사영의 영점을 셀 때 쓴 것이 이것입니다.

(4)와 (5)를 나누어 적은 까닭이 있습니다. 좋은 $a$가 어디에나 있다는 것에는 콤팩트가 필요하지 않습니다. 그러나 좋은 $a$를 조금 흔들어도 여전히 좋다는 것은 콤팩트일 때의 말입니다. 끝없이 뻗은 다양체에는 멀리 갈수록 기울기가 $0$에 가까워지는 함수가 있고, 그런 함수는 아주 조금만 기울여도 먼 곳에 새 임계점이 생길 수 있습니다.

## 증명

:::idea
$\langle a + \operatorname{grad}_M f, \partial_i\psi \rangle$는 $f_a \circ \psi$의 편도함수이다. 이것을 임계점에서 한 번 더 미분하면 $f_a \circ \psi$의 헤세 행렬이 나오고, 같은 식이 법벡터의 집합의 접공간을 정하는 식이다. 그래서 $\pi_f$의 미분의 핵이 헤세 행렬의 핵과 같은 것이 된다. 남은 일은 사드 정리이다.
:::

:::hint
$f$의 연장 $F$의 그래디언트를 $T_pM$에 사영하면 어떤 벡터가 나오는가?
:::

:::hint
$\partial_i(f_a \circ \psi)(x)$를 $\operatorname{grad}_M f(\psi(x)) + a$와 $\partial_i\psi(x)$의 내적으로 쓰고 $x_k$로 미분하라.
:::

:::hint
$E(M)$과 $\mathbb{R}^N$의 차원은 같다. $\pi_f$의 미분이 전사인지는 핵으로 판정할 수 있다.
:::

:::proof
$0$은 그 자리에 맞는 영벡터를 뜻하고, $g = \operatorname{grad}_M f$로 쓴다.

**(1).** $p \in M$이라 하고 $F$를 $f$의 $p$ 근방에서의 매끄러운 연장이라 하자. 다양체 사이의 사상의 미분의 (8)의 $d_pf$는 $p$를 지나는 $M$ 안의 매끄러운 곡선 $\gamma$에서 $(f \circ \gamma)'(0) = DF(p)\gamma'(0)$이므로, 모든 $h \in T_pM$에서
$$
\begin{aligned}
d_pf(h) &= DF(p)h \\
&= \langle \operatorname{grad} F(p), h \rangle
\end{aligned}
$$
이다. 직교사영의 (1)에 의해 $\operatorname{proj}_{T_pM}\operatorname{grad} F(p)$는 $T_pM$의 원소이고 $h \in T_pM$과의 내적이 $\operatorname{grad} F(p)$의 것과 같다. 따라서 조건을 만족하는 원소가 있고 (ii)의 식으로 주어진다. $g_1, g_2 \in T_pM$이 모두 조건을 만족하면 모든 $h \in T_pM$에서 $\langle g_1 - g_2, h \rangle = 0$이고, $h = g_1 - g_2$로 두면 $g_1 = g_2$이다.

$F$의 정의역을 $W$라 하면 $F$는 $W \cap M$의 모든 점의 근방에서도 $f$의 매끄러운 연장이다. 따라서 $W \cap M$에서 $g(x) = \operatorname{proj}_{T_xM}\operatorname{grad} F(x)$이다. $W \cap M$은 $M$에서 열린집합이므로 다양체이고 그 접공간은 $T_xM$이다([[tangent-space-of-a-manifold|다양체의 접공간]]의 (5)). 다양체 위의 매끄러운 접벡터장의 (7)에 의해 $g|_{W \cap M}$은 매끄럽고, 매끄러움은 점의 근방마다 보면 되므로(부분집합 위의 매끄러운 사상의 (7)) $g$는 매끄러운 접벡터장이다.

(i) $p$가 임계점인 것은 정확히 $d_pf = 0$일 때이다(정칙점과 정칙값). $g(p) = 0$이면 $d_pf = 0$이고, $d_pf = 0$이면 $0 = d_pf(g(p)) = \lVert g(p) \rVert^2$이다.

(iii) $x$에서의 값이 $\langle a, x \rangle$인 함수의 $p$에서의 미분은 $h \in T_pM$을 $\langle a, h \rangle = \langle v_a(p), h \rangle$로 보낸다. 따라서 $g(p) + v_a(p)$는 $f_a$에 대한 조건을 만족하는 $T_pM$의 원소이다. $\beta g(p)$는 $\beta f$에 대한 조건을 만족한다.

(iv) $D\psi(x)$는 단사이므로 $\partial_1\psi(x), \dots, \partial_m\psi(x)$는 일차독립이고, $G(x)$는 양의 정부호이다([[positive-definite-matrix|양의 정부호 행렬]]의 (9)). $g(\psi(x)) = c_1(x)\partial_1\psi(x) + \cdots + c_m(x)\partial_m\psi(x)$와 $\partial_i\psi(x)$의 내적은 $G(x)c(x)$의 $i$번째 성분이다. 한편 이 내적은 $d_{\psi(x)}f(D\psi(x)e_i)$이고, 다양체 사이의 사상의 미분의 (7)에 의해
$$
\begin{aligned}
&\langle g(\psi(x)), \partial_i\psi(x) \rangle \\
&\quad = \partial_i(f \circ \psi)(x)
\end{aligned}
$$
이다.

**(2).** $p \frown w$를 $p$로, 또 $w$로 보내는 사상은 선형사상의 제한이고 $g$는 매끄러우므로 $\pi_f$는 매끄럽다. (1)의 (i)과 (iii)에 의해 $p$가 $f_a$의 임계점인 것은 정확히 $g(p) + v_a(p) = 0$일 때이다. $g(p) \in T_pM$이므로 왼쪽은 $\operatorname{proj}_{T_pM}(a + g(p))$이고, 이것이 $0$인 것은 정확히 $a + g(p) \in (T_pM)^\perp$일 때이다. 이때 $z = p \frown (a + g(p))$는 $E(M)$의 점이고 $\pi_f(z) = a$이다. 거꾸로 $p \frown w \in E(M)$이고 $\pi_f(p \frown w) = a$이면 $w = a + g(p)$이므로 $p$는 $f_a$의 임계점이고 $p \frown w$는 $p$를 보낸 점이다. $p$가 다르면 보낸 점도 다르다.

**(3).** $w = a + g(p)$, $z = p \frown w$로 둔다. $m \ge 1$이라 하고 $\psi(u) = p$인 $M$의 국소 매개화 $\psi : U \to \mathbb{R}^N$을 잡아 $\varphi = f_a \circ \psi$, $H = \operatorname{Hess} \varphi(u)$라 하자. (1)의 (iv)의 끝 식을 $f_a$에 쓰면 모든 $x \in U$에서
$$
\begin{aligned}
&\partial_i\varphi(x) \\
&\quad = \langle g(\psi(x)) + v_a(\psi(x)), \partial_i\psi(x) \rangle \\
&\quad = \langle g(\psi(x)) + a, \partial_i\psi(x) \rangle
\end{aligned}
$$
이다. 양쪽을 $x_k$로 편미분하고([[differentiation-rules-in-rn|전미분의 규칙]]의 (4)) $x = u$로 두면
$$
\begin{aligned}
H_{i,k} &= \langle \partial_k(g \circ \psi)(u), \partial_i\psi(u) \rangle \\
&\quad + \langle w, \partial_k\partial_i\psi(u) \rangle
\end{aligned} \qquad (\ast)
$$
이다.

[[tubular-neighbourhood-theorem|콤팩트 다양체의 관 근방]]의 (2)의 (ii)에 의해 $T_zE(M)$은, $\xi \in \mathbb{R}^m$과 $\eta \in \mathbb{R}^N$이 모든 $i$에서
$$
\begin{aligned}
&\langle \eta, \partial_i\psi(u) \rangle \\
&\quad + \xi_1\langle w, \partial_1\partial_i\psi(u) \rangle + \cdots \\
&\quad + \xi_m\langle w, \partial_m\partial_i\psi(u) \rangle = 0
\end{aligned}
$$
을 만족하는 $D\psi(u)\xi \frown \eta$ 전체의 집합이다. $\pi_f$의 식과 연쇄법칙에 의해
$$
\begin{aligned}
&d_z\pi_f(D\psi(u)\xi \frown \eta) \\
&\quad = \eta - d_pg(D\psi(u)\xi) \\
&\quad = \eta - \xi_1\partial_1(g \circ \psi)(u) - \cdots \\
&\qquad - \xi_m\partial_m(g \circ \psi)(u)
\end{aligned}
$$
이다. 이것이 $0$이 되는 $\eta$를 앞의 조건에 넣으면, $(\ast)$에 의해 조건은 모든 $i$에서 $H_{i,1}\xi_1 + \cdots + H_{i,m}\xi_m = 0$이라는 것, 곧 $H\xi = 0$이 된다. 따라서 $d_z\pi_f$의 핵은 $H\xi = 0$인 $\xi$마다 이렇게 정해지는 $D\psi(u)\xi \frown \eta$ 전체의 집합이다. $D\psi(u)$는 단사이고 $\xi = 0$이면 $\eta = 0$이므로, 핵이 $\{0\}$인 것은 정확히 $H\xi = 0$인 $\xi$가 $0$뿐일 때, 곧 $H$가 가역일 때이다. $E(M)$과 $\mathbb{R}^N$의 차원은 모두 $N$이므로 핵이 $\{0\}$인 것은 정확히 $d_z\pi_f$가 전사일 때이다([[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]). $H$가 가역이라는 것이 $p$가 $f_a$의 비퇴화 임계점이라는 말이다.

$m = 0$이면 정의에 의해 $p$는 비퇴화 임계점이다. 이때 $T_pM = \{0\}$이므로 $g = 0$이고 $E(M) = M \frown \mathbb{R}^N$이며, 다양체의 접공간의 (5)와 (6)에 의해 $T_zE(M) = \{0 \frown \eta : \eta \in \mathbb{R}^N\}$이다. $d_z\pi_f$는 $0 \frown \eta$를 $\eta$로 보내므로 전사이다.

$a$가 $\pi_f$의 정칙값인 것은 정확히 $\pi_f^{-1}(a)$의 모든 점이 정칙점일 때이다. (2)의 전단사에 의해 이것은 $f_a$의 임계점이 모두 비퇴화라는 것과 같다.

**(4).** (3)에 의해 이 집합은 $\pi_f$의 정칙값 전체의 집합이고, [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (3)에 의해 $\mathbb{R}^N$에서 조밀하다. $B(b, \varepsilon)$은 공집합이 아닌 열린집합이므로 이런 $a$를 품는다. 끝의 두 문장은 $f = 0$으로 둔 것이다.

**(5).** (iii)은 비퇴화 임계점과 모스 지수의 (5)이다. $M = \emptyset$이면 모든 $a$에서 $f_a$가 모스 함수이고 나머지 주장은 분명하므로 $M \ne \emptyset$이라 하자.

(i) $f_a$가 모스 함수라 하자. $g$는 연속이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 모든 $x \in M$에서 $\lVert g(x) \rVert \le \mu$인 $\mu \ge 0$이 있다. $R = \lVert a \rVert + 1 + \mu$로 두면
$$
\begin{aligned}
&L = \{p \frown w \in E(M) : \\
&\quad \lVert w \rVert \le R\}
\end{aligned}
$$
은 콤팩트이다(콤팩트 다양체의 관 근방의 (1)). $\pi_f$의 임계점 전체의 집합을 $C$라 하면 정칙값은 조밀하다의 (4)에 의해 $\mathbb{R}^N - \pi_f(C \cap L)$은 열린집합이다. $\lVert a' \rVert < \lVert a \rVert + 1$이고 $\pi_f(p \frown w) = a'$이면
$$
\lVert w \rVert = \lVert a' + g(p) \rVert \le R
$$
이므로 $\pi_f^{-1}(a') \subseteq L$이고, 이런 $a'$이 $\pi_f$의 정칙값인 것은 정확히 $a' \notin \pi_f(C \cap L)$일 때이다. 따라서 $f_{a'}$이 모스 함수이고 $\lVert a' \rVert < \lVert a \rVert + 1$인 $a'$ 전체의 집합은 $a$를 품는 열린집합이다. 둘째 문장은 $a = 0$으로 둔 것이다.

(ii) 콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값의 (2)에 의해 모든 $x \in M$에서 $\lVert x \rVert \le \rho$인 $\rho \ge 0$이 있다. (4)에서 $b = 0$으로 두어 $\lVert a \rVert < \varepsilon(\rho + 1)^{-1}$이고 $f_a$가 모스 함수인 $a$를 잡으면, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
\lvert f_a(x) - f(x) \rvert &= \lvert \langle a, x \rangle \rvert \\
&\le \lVert a \rVert\rho < \varepsilon
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[세제곱 함수를 기울이기]
$\mathbb{R}^1$에서 $f(te_1) = t^3$은 $0$에서 퇴화 임계점을 가지므로 모스 함수가 아닙니다. $a = se_1$로 두면 $f_a(te_1) = t^3 + st$이고 도함수는 $3t^2 + s$입니다. $s > 0$이면 임계점이 없고, $s < 0$이면 $t = \sqrt{-s/3}$과 $t = -\sqrt{-s/3}$의 두 곳에 있으며 이계도함수 $6t$는 그곳에서 $0$이 아닙니다. 나쁜 $s$는 $0$ 하나뿐이고, 퇴화 임계점은 한쪽으로 기울이면 사라지고 다른 쪽으로 기울이면 둘로 갈라집니다.
:::

:::example[원 위의 세제곱]
$\mathbb{S}^1$에서 $f(x) = x_1^3$을 $(\cos t, \sin t)$로 읽으면 $\cos^3 t$이고 도함수는 $-3\cos^2 t \sin t$입니다. 임계점은 $(1, 0)$, $(-1, 0)$, $(0, 1)$, $(0, -1)$ 넷이고 뒤의 둘은 이계도함수가 $0$이므로 퇴화입니다. $a = (s, 0)$으로 두면 $f_a$의 도함수가
$$
-\sin t\,(3\cos^2 t + s)
$$
가 됩니다. $s > 0$이면 임계점은 $(1, 0)$과 $(-1, 0)$뿐이고, 이계도함수는 $-(3 + s)$와 $3 + s$입니다. $-3 < s < 0$이면 $\cos^2 t = -s/3$인 네 점이 더 생기고, 그곳의 이계도함수 $6\cos t \sin^2 t$는 $0$이 아닙니다. 어느 쪽이든 모스 함수이지만, $s$가 아무리 $0$에 가까워도 임계점의 개수는 한쪽이 $2$, 다른 쪽이 $6$입니다.
:::

:::counterexample[콤팩트가 아니면 열린집합이 아닐 수 있다]
$\mathbb{R}^1$에서
$$
\begin{aligned}
&f(te_1) = -\tfrac{1}{10}e^{-t}(20 \\
&\quad + \sin 3t + 3\cos 3t)
\end{aligned}
$$
로 두면 도함수는 $e^{-t}(2 + \sin 3t)$입니다. 이것은 늘 양수이므로 $f$는 임계점이 없는 모스 함수이고, $a = 0$은 좋은 값입니다. 이계도함수는 $e^{-t}(3\cos 3t - \sin 3t - 2)$이고, 괄호 안은 $3t = 2\pi k$에서 $1$, $3t = 2\pi k + \pi$에서 $-5$이므로 자연수 $k$마다 그 사이에 이계도함수가 $0$인 $t_k$가 있습니다. $a_k = -e^{-t_k}(2 + \sin 3t_k)e_1$로 두면 $t_ke_1$은 $f_{a_k}$의 퇴화 임계점이므로 $f_{a_k}$는 모스 함수가 아닙니다. 그런데 $k$가 커지면 $t_k$가 커지고 $a_k$는 $0$으로 갑니다. $0$에 얼마든지 가까운 곳에 나쁜 값이 있으므로 (5)의 (i)은 이 다양체에서 성립하지 않습니다.
:::

## 확인 질문

:::check[$M$이 평면 $\{x \in \mathbb{R}^3 : x_3 = 0\}$이고 $f(x) = x_1^2$이면 $f_a$가 모스 함수인 $a$는 어떤 것인가?]
$\operatorname{grad}_M f_a(x) = (2x_1 + a_1, a_2, 0)$입니다. $a_2 \ne 0$이면 임계점이 없으므로 모스 함수입니다. $a_2 = 0$이면 $x_1 = -\frac{1}{2}a_1$인 직선 전체가 임계점이고 헤세 행렬이 $\operatorname{diag}(2, 0)$이므로 모스 함수가 아닙니다. 좋은 $a$는 $a_2 = 0$인 평면을 뺀 나머지이고, 과연 조밀합니다. $a_3$은 $M$ 위의 값을 바꾸지 않으므로 상관이 없습니다.
:::

:::check[(1)의 (ii)의 식에서 연장 $F$를 다른 것으로 바꾸면 $\operatorname{grad} F(p)$도 같은가?]
같지 않을 수 있습니다. 앞 질문의 $M$에서 $x_1^2$과 $x_1^2 + x_3$은 모두 $f$의 연장이지만 그래디언트는 $(2x_1, 0, 0)$과 $(2x_1, 0, 1)$입니다. 다른 것은 $M$에 수직인 성분뿐이고, $T_pM$에 사영하면 같은 벡터가 됩니다. 접그래디언트는 $M$ 위의 $f$만으로 정해집니다.
:::
