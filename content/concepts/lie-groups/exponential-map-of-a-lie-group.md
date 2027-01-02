---
title: 리 군의 지수사상
title_en: "The Exponential Map of a Lie Group"
aliases: ["리 군의 지수사상", "리 군의 한 매개변수 부분군", "리 군의 딸림 표현", "연결 아벨 리 군", "exponential map", "one-parameter subgroup of a Lie group", "adjoint representation of a Lie group"]
kind: theorem
field: lie-groups
msc: ["22E15", "22E60"]
level: grad
summary: "리 대수의 원소마다 한 매개변수 부분군이 하나씩 있음을 보이고 지수사상을 정의한다. 지수사상이 매끄럽고 0 에서 국소 미분동형이라는 것, 준동형과의 관계, 딸림 표현의 미분이 리 괄호라는 것을 증명하고, 연결 아벨 리 군을 모두 찾는다."
requires: [lie-group, lie-derivative-of-a-vector-field, commuting-flows, flow-on-an-abstract-manifold, vector-field-as-derivation, constant-rank-theorem, differential-and-curves, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, tangent-space-as-derivations, lie-algebra, group-homomorphism, homomorphism-kernel-and-image, subgroup-generated-by-a-subset, complex-matrix-exponential-laws, matrix-exponential, discrete-subgroup-has-basis, extension-to-a-basis, sequence-in-a-space, exponential-map-surjectivity, unit-circle-parametrization, symmetric-group]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "The exponential map, 3b-liegroups.tex:393–696"
    checked: original
    note: "한 매개변수 부분군과 왼쪽 불변 벡터장의 적분곡선이 같다는 것(405–433행), 지수사상이 매끄럽다는 것을 G × 𝔤 위의 벡터장의 흐름으로 보이는 방법과 0 에서의 미분(502–553행), 준동형과의 관계(560–581행)의 증명을 따른다. 행렬의 경우는 617–627행이다. 지수의 곱을 v + w 와 나머지로 쓰는 것은 648–662행, 딸림 표현은 688–696행의 연습문제이다. 예시 '전사가 아닌 지수사상'은 635–646행의 연습문제와 같은 대상이다. 예시 '하이젠베르크 군'의 군은 17–29행에 있다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "1.3, p. 13–20"
    checked: original
    note: "출처는 한 매개변수 부분군의 존재를 리 부분군과 준동형의 올림에서 얻고, 딸림 표현의 미분이 괄호라는 것(Proposition 1.40, p. 17–18)을 캠벨 공식에서 얻는다. 이 항목은 둘 다 흐름에서 얻는다. 교환에 관한 (7)은 Proposition 1.42 와 Remark 1.43 (p. 18–19)에 해당한다. 특수선형군 SL(2, ℝ)의 지수사상이 전사가 아니라는 것은 p. 15 에 언급되어 있다. 연결 아벨 리 군은 Theorem 1.44 (p. 19–20)이다. 출처는 닫힌 부분군 정리와 몫군을 쓰고, 이 항목은 핵이 이산이라는 것과 전단사인 준동형이 동형이라는 것을 쓴다."
  - ref: chua-differential-geometry
    loc: "Lie groups, dg.tex:1501–1577"
    checked: original
    note: "한 매개변수 부분군이 모든 시각에 정의된다는 것(1501–1522행), 행렬의 경우(1524–1534행), 지수사상의 정의와 성질(1536–1577행)이다. 매끄러움은 상미분방정식의 해가 매개변수에 매끄럽게 따른다는 것을 근거로 들고, 준동형과의 관계는 연습문제로 둔다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
리 군, 왼쪽 불변 벡터장 $X^v$, 리 대수 $\mathfrak{g}$, $L_g$와 $R_g$는 [[lie-group|리 군과 그 리 대수]]의 것이고, 흐름과 완비는 [[flow-on-an-abstract-manifold|벡터장의 흐름]]의 것이다. $G$, $H$는 리 군이고 $n = \dim G$이다. $\mathfrak{g}$에는 유한차원 벡터공간의 다양체 구조를 준다.

**한 매개변수 부분군과 지수사상.** 덧셈군 $\mathbb{R}$에서 $G$로 가는 리 군 준동형을 $G$의 **한 매개변수 부분군**이라 한다. $v \in \mathfrak{g}$에 대하여 $\gamma_v : \mathbb{R} \to G$를 $\gamma_v(0) = e$인 $X^v$의 적분곡선이라 하고
$$
\exp(v) = \gamma_v(1)
$$
로 정한 $\exp : \mathfrak{g} \to G$를 $G$의 **지수사상**(exponential map)이라 한다. 어느 군의 것인지 밝힐 때는 $\exp_G$로 쓴다.

다음이 성립한다. $v, w \in \mathfrak{g}$이다.

1. (한 매개변수 부분군) $\gamma_v$는 한 매개변수 부분군이고, $v$를 $\gamma_v$로 보내는 것은 $\mathfrak{g}$에서 한 매개변수 부분군 전체로 가는 전단사이며 역은 $\gamma$를 $\gamma'(0)$으로 보낸다. 모든 실수 $s$, $t$에서
   $$
   \begin{aligned}
   &\exp(tv) = \gamma_v(t), \\
   &\exp((s + t)v) = \exp(sv)\exp(tv)
   \end{aligned}
   $$
   이다. $X^v$의 흐름은 $\theta_t(g) = g\exp(tv)$이다.
2. (매끄러움) $\exp$는 매끄럽고 $d_0\exp$는 $\mathfrak{g}$의 항등사상이다. 따라서 $0$의 열린 근방 $B$가 있어 $\exp(B)$는 $G$에서 $e$의 열린 근방이고 $\exp|_B : B \to \exp(B)$는 미분동형이다.
3. (준동형) $\varphi, \psi : G \to H$가 리 군 준동형이라 하자.
   - (i) $\varphi(\exp_G(v)) = \exp_H(d_e\varphi(v))$이다.
   - (ii) $G$가 연결이고 $d_e\varphi = d_e\psi$이면 $\varphi = \psi$이다.
4. (행렬) $F$가 $\mathbb{R}$이거나 $\mathbb{C}$이면 $GL_n(F)$, $n \ge 1$의 지수사상은 [[matrix-exponential|행렬 지수]]이다.
5. (딸림 표현) $g \in G$에 대하여 $c_g(h) = ghg^{-1}$, $\operatorname{Ad}(g) = d_ec_g$로 둔다.
   - (i) $\operatorname{Ad}(g)$는 리 대수 $\mathfrak{g}$의 동형사상이고 $\operatorname{Ad}(gh) = \operatorname{Ad}(g) \circ \operatorname{Ad}(h)$이며 $\exp(\operatorname{Ad}(g)v) = g\exp(v)g^{-1}$이다.
   - (ii) $w$를 정하면 $g$를 $\operatorname{Ad}(g)w$로 보내는 $G \to \mathfrak{g}$는 매끄럽고
     $$
     \begin{aligned}
     &\frac{d}{dt}\Big|_{t=0} \operatorname{Ad}(\exp(tv))w \\
     &\quad = [v, w]
     \end{aligned}
     $$
     이다.
   - (iii) $n \ge 1$이고 $\mathfrak{g}$의 기저로 선형사상을 행렬로 쓰면 $\operatorname{Ad} : G \to GL_n(\mathbb{R})$은 리 군 준동형이고 $d_e\operatorname{Ad}(v) = \operatorname{ad}(v)$이다. 따라서 $\operatorname{Ad}(\exp(v))$의 행렬은 $\operatorname{ad}(v)$의 행렬의 행렬 지수이다.
6. (합의 지수) $j$가 자연수일 때 $G$에서
   $$
   \Bigl(\exp\bigl(\tfrac{1}{j}v\bigr)\exp\bigl(\tfrac{1}{j}w\bigr)\Bigr)^j
   $$
   은 $j \to \infty$일 때 $\exp(v + w)$로 [[sequence-in-a-space|수렴한다]].
7. (교환)
   - (i) $[v, w] = 0$인 것은 정확히 모든 실수 $s$, $t$에서 $\exp(sv)\exp(tw) = \exp(tw)\exp(sv)$일 때이다. 이때 $\exp(v + w) = \exp(v)\exp(w)$이다.
   - (ii) $G$가 아벨군이면 $\mathfrak{g}$는 가환이다. $G$가 연결이면 거꾸로도 성립한다.
8. (연결 아벨 리 군) $G$가 연결이고 아벨군이면, $0 \le d \le n$인 정수 $d$가 있어 $G$는 리 군으로서 $\mathbb{T}^d \times \mathbb{R}^{n-d}$와 동형이다. $\mathbb{T}$는 절댓값이 $1$인 복소수의 곱셈군이다.
:::

:::english
Let $G$ be a Lie group with Lie algebra $\mathfrak{g}$. For $v \in \mathfrak{g}$ let $\gamma_v$ be the integral curve of the left-invariant field $X^v$ with $\gamma_v(0) = e$, and define the **exponential map** by $\exp(v) = \gamma_v(1)$.

1. (One-parameter subgroups) The $\gamma_v$ are exactly the smooth homomorphisms $\mathbb{R} \to G$, and $\gamma_v'(0) = v$. We have $\exp(tv) = \gamma_v(t)$, and the flow of $X^v$ is right multiplication by $\exp(tv)$.
2. (Smoothness) The map $\exp$ is smooth with $d_0\exp = \mathrm{id}$, hence a diffeomorphism from a neighbourhood of $0$ onto a neighbourhood of $e$.
3. (Homomorphisms) For a Lie group homomorphism $\varphi$, $\varphi \circ \exp = \exp \circ\, d_e\varphi$; if $G$ is connected, $\varphi$ is determined by $d_e\varphi$.
4. (Matrices) For $GL_n(F)$ it is the matrix exponential.
5. (Adjoint representation) With $\operatorname{Ad}(g) = d_e(h \to ghg^{-1})$, each $\operatorname{Ad}(g)$ is an automorphism of $\mathfrak{g}$, $\exp(\operatorname{Ad}(g)v) = g\exp(v)g^{-1}$, and the derivative of $\operatorname{Ad}$ at $e$ is $\operatorname{ad}$; hence $\operatorname{Ad}(\exp v)$ is the matrix exponential of $\operatorname{ad}(v)$.
6. (Exponential of a sum) $(\exp(v/j)\exp(w/j))^j \to \exp(v + w)$.
7. (Commutation) $[v, w] = 0$ exactly when $\exp(sv)$ and $\exp(tw)$ commute for all $s, t$, and then $\exp(v + w) = \exp(v)\exp(w)$. An abelian $G$ has an abelian Lie algebra, and conversely if $G$ is connected.
8. (Connected abelian groups) A connected abelian Lie group is isomorphic to $\mathbb{T}^d \times \mathbb{R}^{n-d}$ for some $d$.
:::

## 직관

항등원에서 방향 $v$로 출발해, 가는 동안에도 늘 "왼쪽 곱으로 옮긴 $v$"의 방향으로 계속 가는 길이 $\gamma_v$입니다. 이 길은 시간을 더하는 것이 군의 곱이 되는 길이고, 단위 시간 뒤에 닿는 점이 $\exp(v)$입니다. 지수사상은 리 대수라는 평평한 공간을 군에 감아 붙이는 사상입니다. $0$ 가까이에서는 주름 없이 붙으므로 항등원 둘레의 좌표로 쓸 수 있습니다.

멀리 가면 사정이 다릅니다. $\mathbb{T}$에서는 직선이 원을 여러 번 감고, 어떤 군에서는 지수사상의 상이 군을 다 덮지 못합니다. 또 $\exp(v)\exp(w)$와 $\exp(v + w)$는 일반으로 다르지만, 조금씩 번갈아 가면 차이가 사라진다는 것이 (6)입니다. 둘이 정확히 같아지는 것은 두 방향의 흐름이 교환할 때이고, 그 조건이 괄호가 $0$이라는 것입니다.

## 증명

:::idea
$X^v$의 흐름은 $\exp(tv)$를 오른쪽에 곱하는 것이다. 이 사실에 흐름에 대한 정리를 차례로 쓴다.
:::

:::hint
$\exp$가 매끄럽다는 것은 벡터장 $X^v$의 해가 $v$에 매끄럽게 따른다는 말이다. $v$를 좌표로 더한 다양체 $G \times \mathfrak{g}$ 위의 벡터장 하나로 바꾸어 보라.
:::

:::hint
(5)의 미분: $X^v$의 흐름으로 $X^w$를 당긴 벡터장의 $e$에서의 값을 계산하라.
:::

:::proof
**(1).** $X^v$는 완비이므로 $\gamma_v$는 $\mathbb{R}$에서 정의된다. $L_g$는 $X^v$의 적분곡선을 적분곡선으로 보내므로 $g\gamma_v(t)$는 $g$에서 출발하는 적분곡선이고, $\theta_t(g) = g\gamma_v(t)$이다. $g = \gamma_v(s)$로 두면 $\gamma_v(s)\gamma_v(t) = \theta_t(\theta_s(e)) = \gamma_v(s + t)$이다. 거꾸로 $\gamma$가 한 매개변수 부분군이고 $v = \gamma'(0)$이면 $\gamma(t + s) = L_{\gamma(t)}(\gamma(s))$를 $s = 0$에서 미분해 $\gamma'(t) = X^v_{\gamma(t)}$를 얻으므로 $\gamma = \gamma_v$이다. $X^{tv} = tX^v$이므로 벡터장의 흐름의 (3)에 의해 $\gamma_{tv}(1) = \gamma_v(t)$이다.

**(2).** $G \times \mathfrak{g}$ 위에서 $(g, v)$에서의 값이 $(X^v_g, 0)$인 것을 $Y$라 하자. $\mathfrak{g}$의 기저 $v_1, \dots, v_n$에 대한 좌표를 $a_1, \dots, a_n$이라 하면 $Y$는 $\sum_i a_i(X^{v_i}, 0)$이므로 매끄러운 벡터장이다. $(g\exp(tv), v)$는 $(g, v)$에서 출발하는 $Y$의 적분곡선이고 모든 시각에 정의된다. $Y$의 흐름은 매끄러우므로 $v$를 $(\exp(v), v)$로 보내는 사상이 매끄럽고 $\exp$도 그렇다. 곡선 $tv$를 쓰면 $d_0\exp(v) = \frac{d}{dt}\big|_{t=0}\exp(tv) = v$이다. 나머지는 역함수 정리([[differential-and-curves|사상의 미분과 곡선의 속도]]의 (4))이다.

**(3).** $\varphi \circ \gamma_v$는 $0$에서의 속도가 $d_e\varphi(v)$인 $H$의 한 매개변수 부분군이므로 (1)에 의해 $\varphi(\exp_G(tv)) = \exp_H(t\,d_e\varphi(v))$이다. $d_e\varphi = d_e\psi$이면 $\varphi$와 $\psi$는 $\exp_G(\mathfrak{g})$에서 같다. 이 집합은 (2)에 의해 $e$의 근방이고, $G$가 연결이면 리 군과 그 리 대수의 (5)의 (ii)에 의해 $G$를 생성하므로 $\varphi = \psi$이다([[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (7)).

**(4).** [[complex-matrix-exponential-laws|복소 행렬 지수의 법칙]]의 (6)에 의해 $t$를 $\exp(tA)$로 보내는 곡선은 매끄럽고 $\frac{d}{dt}\exp(tA) = \exp(tA)A$이다. 리 군과 그 리 대수의 (8)에 의해 이것은 $I_n$에서 출발하는 $X^A$의 적분곡선이다.

**(5).** (i) $c_g$는 $G$에서 $G$로 가는 리 군의 동형사상이고 $c_{gh} = c_g \circ c_h$이므로, 리 군과 그 리 대수의 (4)의 (ii)와 연쇄법칙, (3)에서 나온다.

(ii) $e$를 품는 차트 $(U, x)$와 $e$의 둘레에서 $x_i$와 같은 $f_i \in C^\infty(G)$를 잡는다(다양체 사이의 매끄러운 사상의 (7)의 (ii)). $\operatorname{Ad}(g)w$의 $i$번째 성분은
$$
\frac{\partial}{\partial t}\Big|_{t=0} f_i(g\exp(tw)g^{-1})
$$
이고 이것은 $g$의 매끄러운 함수이다. (1)에 의해 $X^v$의 흐름은 $\theta_t = R_{\exp(tv)}$이므로, [[lie-derivative-of-a-vector-field|벡터장의 리 미분]]의 기호로
$$
\begin{aligned}
&(\theta_t^*X^w)_e \\
&\quad = dR_{\exp(-tv)}\bigl(dL_{\exp(tv)}(w)\bigr) \\
&\quad = \operatorname{Ad}(\exp(tv))w
\end{aligned}
$$
이다. 같은 항목의 (1)에 의해 이것의 $t = 0$에서의 미분계수는 $[X^v, X^w]_e = [v, w]$이다.

(iii) (i)과 (ii)에 의해 $\operatorname{Ad}$의 행렬의 성분은 매끄럽고 $\operatorname{Ad}$는 준동형이며, (ii)의 식이 $d_e\operatorname{Ad}(v)w = [v, w]$이다. 마지막 문장은 $\operatorname{Ad}$에 (3)의 (i)과 (4)를 쓴 것이다.

**(6).** (2)의 $B$를 잡는다. $s$가 $0$에 가까우면 $\exp(sv)\exp(sw) \in \exp(B)$이므로
$$
Z(s) = (\exp|_B)^{-1}(\exp(sv)\exp(sw))
$$
는 $0$의 둘레에서 매끄럽고 $Z(0) = 0$이다. 곱의 미분은 $d_{(e,e)}\mu(v, w) = v + w$이므로(사상의 미분과 곡선의 속도의 (6)) $Z'(0) = v + w$이다. $j$가 충분히 크면
$$
\begin{aligned}
&\Bigl(\exp\bigl(\tfrac{1}{j}v\bigr)\exp\bigl(\tfrac{1}{j}w\bigr)\Bigr)^j \\
&\quad = \exp\bigl(Z(\tfrac{1}{j})\bigr)^j \\
&\quad = \exp\bigl(jZ(\tfrac{1}{j})\bigr)
\end{aligned}
$$
이고, $jZ(\frac{1}{j})$는 $Z'(0) = v + w$로 수렴하며 $\exp$는 연속이다.

**(7).** (i) $[X^v, X^w] = X^{[v,w]}$이므로 $[v, w] = 0$인 것은 $[X^v, X^w] = 0$인 것과 같다. 두 벡터장은 완비이고 흐름은 $\exp(sv)$와 $\exp(tw)$를 오른쪽에 곱하는 것이므로, [[commuting-flows|교환하는 흐름]]의 (3)에 의해 이것은 모든 $g$, $s$, $t$에서 $g\exp(tw)\exp(sv) = g\exp(sv)\exp(tw)$인 것과 같다. 이때 $t$를 $\exp(tv)\exp(tw)$로 보내는 것은 $0$에서의 속도가 $v + w$인 한 매개변수 부분군이므로 (1)에 의해 $\exp(t(v + w))$이다.

(ii) $G$가 아벨군이면 (i)에 의해 모든 $v$, $w$에서 $[v, w] = 0$이다. $G$가 연결이고 $\mathfrak{g}$가 가환이면 (i)에 의해 $\exp(\mathfrak{g})$의 원소는 서로 교환하고 이 집합은 $G$를 생성하므로 $G$는 아벨군이다(부분집합으로 생성한 부분군의 (8)).

**(8).** $n = 0$이면 $G$는 한 점이다. $n \ge 1$이라 하자. (7)에 의해 $\exp : \mathfrak{g} \to G$는 덧셈군 $\mathfrak{g}$에서 나가는 리 군 준동형이다. 그 상은 $e$의 근방을 포함하는 부분군이므로 리 군과 그 리 대수의 (5)에 의해 $G$이다. $\exp$는 $B$에서 단사이므로 $\Gamma = \operatorname{Ker} \exp$의 $B$에 드는 원소는 $0$뿐이다. $\mathfrak{g}$를 $\mathbb{R}^n$과 같은 것으로 보면 [[discrete-subgroup-has-basis|이산 부분군의 기저]]의 (1)과 (3)에 의해 $\Gamma$는 이산이고, $\mathbb{R}$ 위에서 일차독립인 $\mathbb{Z}$-기저 $u_1, \dots, u_d$를 갖는다. 이것을 $\mathfrak{g}$의 기저 $u_1, \dots, u_n$으로 늘리고([[extension-to-a-basis|기저로 늘리기]]) $\sigma(a) = \sum_i a_iu_i$라 하면 $\exp \circ \sigma : \mathbb{R}^n \to G$는 전사인 준동형이고 핵은 $\mathbb{Z}^d \times \{0\}$이다.

$\mathbb{T}$는 $z$를 $|z|^2$으로 보내는 리 군 준동형 $GL_1(\mathbb{C}) \to GL_1(\mathbb{R})$의 핵이므로 리 군과 그 리 대수의 (4)의 (iii)과 (7)에 의해 리 군이다. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (6)에 의해
$$
\begin{aligned}
&E(a_1, \dots, a_n) \\
&= (e^{2\pi ia_1}, \dots, e^{2\pi ia_d}, \\
&\qquad a_{d+1}, \dots, a_n)
\end{aligned}
$$
로 정한 $E : \mathbb{R}^n \to \mathbb{T}^d \times \mathbb{R}^{n-d}$도 전사인 리 군 준동형이고 핵은 $\mathbb{Z}^d \times \{0\}$이다. $E$의 $0$에서의 미분은 동형사상이므로 $E$는 잠수이다. 따라서 $\varphi(E(a)) = \exp(\sigma(a))$인 전단사 준동형 $\varphi : \mathbb{T}^d \times \mathbb{R}^{n-d} \to G$가 있고, [[constant-rank-theorem|계수 정리]]의 (4)의 (iii)에 의해 $\varphi$는 매끄럽다. 리 군과 그 리 대수의 (4)의 (i)에 의해 $\varphi$는 리 군의 동형사상이다.
:::

## 예시와 반례

:::example[하이젠베르크 군]
$E_{ij}$를 $(i, j)$ 성분만 $1$인 $3 \times 3$ 행렬이라 합시다. 대각성분이 $1$인 위삼각 실행렬 전체는 $GL_3(\mathbb{R})$의 부분군이고 부분다양체이므로 $3$차원 리 군이며, 그 리 대수는 $v = E_{12}$, $w = E_{23}$, $E_{13}$이 생성하고 $[v, w] = E_{13}$입니다. 이 군에서
$$
\begin{aligned}
&\exp(v)\exp(w) \\
&\quad = I + v + w + E_{13}, \\
&\exp(v + w) \\
&\quad = I + v + w + \tfrac{1}{2}E_{13}
\end{aligned}
$$
이므로 둘은 다릅니다. (6)의 열은 $I + v + w + \frac{j+1}{2j}E_{13}$이고 $\exp(v + w)$로 수렴합니다.
:::

:::example[전사가 아닌 지수사상]
$SL_2(\mathbb{R})$은 연결이지만 지수사상은 전사가 아닙니다. [[exponential-map-surjectivity|행렬 지수가 전사인 군과 아닌 군]]의 (4)에 의해 대각합이 $0$인 실행렬 $X$에서 $\operatorname{tr}\exp(X) \ge -2$이므로, 대각성분이 $-2$, $-\frac{1}{2}$인 대각행렬은 지수사상의 값이 아닙니다. 그래도 $SL_2(\mathbb{R})$의 모든 원소는 지수의 유한 곱입니다.
:::

:::counterexample[이산위상을 준 대칭군 S₃]
[[symmetric-group|대칭군]] $S_3$에 이산위상을 주면 $0$차원 리 군이고 리 대수 $\{0\}$은 가환이지만 $S_3$은 아벨군이 아닙니다. 항등사상과 자명한 준동형은 $d_e$가 같지만 서로 다릅니다. (3)의 (ii)와 (7)의 (ii)에서 연결이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[한 시각에서만 교환하는 두 지수]
$GL_2(\mathbb{C})$에서 $v$를 대각성분이 $\pi i$, $-\pi i$인 대각행렬, $w$를 $(1, 2)$ 성분만 $1$인 행렬이라 합시다. $\exp(v) = -I_2$이므로 $\exp(v)$는 모든 원소와 교환하지만 $[v, w] = vw - wv = 2\pi iw \ne 0$입니다. (7)의 (i)은 모든 $s$, $t$에서 교환할 것을 요구합니다.
:::

## 확인 질문

:::check[$\gamma : \mathbb{R} \to G$가 한 매개변수 부분군이고 $\gamma(t_0) = e$인 $t_0 > 0$이 있으면, $\gamma$는 어떤 곡선인가?]
$\gamma(t + t_0) = \gamma(t)$이므로 주기를 갖습니다. $\gamma'(0) = 0$이면 상수이고, 아니면 닫힌 곡선을 되풀이합니다. 예컨대 $\mathbb{T}$의 $e^{2\pi it}$가 그렇습니다.
:::

:::check[(8)에서 $G$가 콤팩트하면 $d$는 얼마인가?]
$d = n$입니다. $d < n$이면 $\mathbb{T}^d \times \mathbb{R}^{n-d}$에서 $\mathbb{R}$로 가는 사영은 연속이고 상이 유계가 아니므로 콤팩트하지 않습니다.
:::
