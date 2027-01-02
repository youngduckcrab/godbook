---
title: 포물형 문제의 약해
title_en: Weak Solution of a Parabolic Problem
aliases: [포물형 방정식의 약한 해, 열방정식의 약한 해, 포물형 문제의 틀, 계수 판정, weak solution of a parabolic equation, abstract parabolic problem]
kind: definition
field: partial-differential-equations
msc: ["35K90", "35D30", "35K20"]
level: grad
summary: "공간 변수의 미분을 대칭이고 강압적인 형식으로 바꾸어 포물형 문제의 약해를 정한다. 약해라는 것은 고유벡터에 대한 계수가 저마다 1계 선형 상미분방정식을 만족한다는 것과 같고, 그래서 약해는 많아야 하나이다. 경계에서 0이고 닫힌 원기둥에서 연속인 열방정식의 해는 경계의 모양에 상관없이 약해이다."
requires: [hilbert-space-valued-functions-of-time, eigenvalues-of-a-compactly-embedded-form, hilbert-space, lax-milgram-theorem, compact-operator, separable-normed-space, orthonormal-basis-of-a-hilbert-space, orthogonal-decomposition-of-a-hilbert-space, cauchy-schwarz-inequality, normed-space-examples, integral-of-a-banach-valued-function, uniform-convergence-and-derivative, du-bois-reymond-lemma, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, sobolev-space-h1-zero, dirichlet-eigenvalues-of-a-bounded-open-set, min-max-and-domain-monotonicity, neumann-eigenvalues, classical-and-weak-solutions, leibniz-integral-rule, partial-derivatives-of-improper-parameter-integrals, multiplication-operators-on-l2-of-an-open-set, sturm-liouville-heat-equation]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "11.2 Weak solution of parabolic PDEs, 식 (11.1) (p.98), (11.2)와 그 뒤의 문단 (pp.98–99)"
    checked: original
    note: "출처의 해는 시각에 대하여 제곱적분가능한 V 값 함수이고 도함수는 V 의 쌍대공간의 값을 갖는 약한 도함수이며, 방정식은 거의 모든 시각에서 성립한다. 형식은 시각에 따라 변해도 되고 대칭이 아니어도 된다. 이 항목은 연속인 H 값 함수만 쓰고, 그 대신 형식이 대칭이며 시각에 상관없고 V 가 H 에 콤팩트하게 들어간다고 가정한다. 시각의 함수와 시험벡터의 곱으로 시험하는 (3)의 꼴은 출처 p.99 에도 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라는 실수이다. 시각의 함수의 공간 $C([0, T]; H)$, 미분과 도함수(끝점에서는 한쪽)는 [[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]의 것이다.

**포물형 문제의 틀.** $V$, $H$, $\iota$, $a$는 [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 가정을 만족한다. 곧 $V \ne \{0\}$는 [[separable-normed-space|가분]]인 [[hilbert-space|힐베르트 공간]], $H$는 힐베르트 공간, $\iota : V \to H$는 단사인 [[compact-operator|콤팩트 작용소]]이고, $a$는 $V$ 위의 유계이고 대칭인 쌍선형 형식이며, 양수 $c$가 있어 모든 $v \in V$에서 $a(v, v) \ge c\lVert v \rVert_V^2$이다. $v$와 $\iota v$를 같은 것으로 보아 $V \subseteq H$로 쓴다. 아래첨자가 없는 $\langle \cdot, \cdot \rangle$과 $\lVert \cdot \rVert$는 $H$의 것이다. $H_0$은 $V$의 $H$에서의 폐포이고, $(\lambda_k)_{k \in I}$, $(e_k)_{k \in I}$는 그 항목의 고유계이다. $h \in H$의 계수를 $h_k = \langle h, e_k \rangle$으로 쓴다. $\{e_k : k \in I\}$는 $H_0$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이고, 모든 $v \in V$에서 $a(v, e_k) = \lambda_k\langle v, e_k \rangle$이다.

**약해.** $T > 0$, $f \in H_0$, $F \in C([0, T]; H)$라 하자. 함수 $u : [0, T] \to H$가 포물형 문제
$$
u' + Au = F, \qquad u(0) = f
$$
의 **약해**(weak solution)라는 것은 다음 셋이 성립한다는 것이다. 여기서 $u' + Au = F$는 (다)를 줄여 적은 이름이다.

- (가) $u \in C([0, T]; H)$이고 $u(0) = f$이다.
- (나) $0 < t \le T$이면 $u(t) \in V$이다.
- (다) $v \in V$이고 $0 < t \le T$이면 실함수 $\langle v, u(\cdot) \rangle$은 $t$에서 미분가능하고
  $$
  \begin{aligned}
  &\frac{d}{dt}\langle v, u(t) \rangle + a(v, u(t)) \\
  &\quad = \langle v, F(t) \rangle
  \end{aligned}
  $$
  이다.

다음이 성립한다. $c_k(t) = \langle u(t), e_k \rangle$이고 $F_k(t) = \langle F(t), e_k \rangle$이다.

1. (유일성) $u$가 약해이면 모든 $k \in I$와 $t \in [0, T]$에서
   $$
   \begin{aligned}
   c_k(t) &= e^{-\lambda_kt}f_k \\
   &\quad + \int_0^t e^{-\lambda_k(t - s)}F_k(s)\,ds
   \end{aligned}
   $$
   이다. 따라서 약해는 많아야 하나이다.
2. (고전적 해) $\Omega$가 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합이고 $V = \mathbf{H}^1_0(\Omega)$, $H = \mathbf{L}^2(\Omega)$, $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$라 하자. $u, F_0 : \overline{\Omega} \times [0, T] \to \mathbb{R}$가 연속이고, $\partial\Omega \times [0, T]$에서 $u = 0$이며, $\Omega \times (0, T)$에서 $\partial_ju$, $\partial_i\partial_ju$, $\partial_tu$가 있고 연속이며 $\partial_tu = \operatorname{lap} u + F_0$이라 하자. 그러면 $u(\cdot, t)$가 주는 원소를 $t$에 대응시키는 함수는, $f$가 $u(\cdot, 0)$이 주는 원소이고 $F(t)$가 $F_0(\cdot, t)$가 주는 원소인 문제의 약해이다. $\partial\Omega$에 관한 가정은 없다.
3. (적분한 꼴) $u$가 약해이면 모든 $v \in V$에서 $a(v, u(\cdot))$는 $(0, T]$에서 연속이다. 거꾸로 $u$가 (가)와 (나)를 만족하고 모든 $v \in V$에서 $a(v, u(\cdot))$가 $(0, T]$에서 연속이라 하자. $u$가 약해인 것은 정확히, $v \in V$와 $0 < \tau < T$, 그리고 연속미분가능하고 $\varphi(\tau) = \varphi(T) = 0$인 모든 $\varphi : [\tau, T] \to \mathbb{R}$에서
   $$
   \begin{aligned}
   &-\int_\tau^T \varphi'(t)\langle v, u(t) \rangle\,dt \\
   &\quad + \int_\tau^T \varphi(t)\,a(v, u(t))\,dt \\
   &= \int_\tau^T \varphi(t)\langle v, F(t) \rangle\,dt
   \end{aligned}
   $$
   일 때이다.
4. (보이지 않는 열원) $u$가 $F$에 대한 약해인 것은 정확히 $\operatorname{proj}_{H_0}F$에 대한 약해일 때이다.
5. (계수 판정) $u$가 (가)를 만족하고 모든 $t$에서 $u(t) \in H_0$이라 하자. $u$가 약해인 것은 정확히 모든 $k \in I$와 $t \in (0, T]$에서
   $$
   c_k'(t) = -\lambda_kc_k(t) + F_k(t)
   $$
   일 때이다.
:::

:::english
The scalars are real. The space $C([0, T]; H)$ and derivatives (one-sided at end points) are as in the entry on Hilbert-space-valued functions of time.

**The setting for parabolic problems.** $V$, $H$, $\iota$, $a$ satisfy the assumptions of the entry on eigenvalues of a compactly embedded form: $V \ne \{0\}$ is a separable Hilbert space, $H$ is a Hilbert space, $\iota : V \to H$ is an injective compact operator, and $a$ is a bounded symmetric bilinear form on $V$ for which there is $c > 0$ with $a(v, v) \ge c\lVert v \rVert_V^2$ for all $v \in V$. We identify $v$ with $\iota v$ and write $V \subseteq H$. Inner products and norms without a subscript are those of $H$. $H_0$ is the closure of $V$ in $H$, and $(\lambda_k)_{k \in I}$, $(e_k)_{k \in I}$ is an eigensystem as in that entry. The coefficients of $h \in H$ are $h_k = \langle h, e_k \rangle$. The set $\{e_k : k \in I\}$ is an orthonormal basis of $H_0$, and $a(v, e_k) = \lambda_k\langle v, e_k \rangle$ for all $v \in V$.

**Weak solution.** Let $T > 0$, $f \in H_0$ and $F \in C([0, T]; H)$. A function $u : [0, T] \to H$ is a **weak solution** of the parabolic problem
$$
u' + Au = F, \qquad u(0) = f
$$
if the following three conditions hold. Here $u' + Au = F$ is a short name for (c).

- (a) $u \in C([0, T]; H)$ and $u(0) = f$.
- (b) $u(t) \in V$ for $0 < t \le T$.
- (c) For $v \in V$ and $0 < t \le T$ the real function $\langle v, u(\cdot) \rangle$ is differentiable at $t$ and
  $$
  \begin{aligned}
  &\frac{d}{dt}\langle v, u(t) \rangle + a(v, u(t)) \\
  &\quad = \langle v, F(t) \rangle .
  \end{aligned}
  $$

The following hold, with $c_k(t) = \langle u(t), e_k \rangle$ and $F_k(t) = \langle F(t), e_k \rangle$.

1. (Uniqueness) If $u$ is a weak solution, then for all $k \in I$ and $t \in [0, T]$
   $$
   \begin{aligned}
   c_k(t) &= e^{-\lambda_kt}f_k \\
   &\quad + \int_0^t e^{-\lambda_k(t - s)}F_k(s)\,ds .
   \end{aligned}
   $$
   Hence there is at most one weak solution.
2. (Classical solutions) Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^n$, $V = \mathbf{H}^1_0(\Omega)$, $H = \mathbf{L}^2(\Omega)$ and $a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle$. Let $u, F_0 : \overline{\Omega} \times [0, T] \to \mathbb{R}$ be continuous with $u = 0$ on $\partial\Omega \times [0, T]$, and suppose that in $\Omega \times (0, T)$ the derivatives $\partial_ju$, $\partial_i\partial_ju$, $\partial_tu$ exist and are continuous and $\partial_tu = \operatorname{lap} u + F_0$. Then the function that assigns to $t$ the element given by $u(\cdot, t)$ is the weak solution of the problem in which $f$ is the element given by $u(\cdot, 0)$ and $F(t)$ the element given by $F_0(\cdot, t)$. Nothing is assumed about $\partial\Omega$.
3. (Integrated form) If $u$ is a weak solution, then $a(v, u(\cdot))$ is continuous on $(0, T]$ for all $v \in V$. Conversely, let $u$ satisfy (a) and (b) and let $a(v, u(\cdot))$ be continuous on $(0, T]$ for all $v \in V$. Then $u$ is a weak solution exactly when, for all $v \in V$, all $0 < \tau < T$ and all continuously differentiable $\varphi : [\tau, T] \to \mathbb{R}$ with $\varphi(\tau) = \varphi(T) = 0$,
   $$
   \begin{aligned}
   &-\int_\tau^T \varphi'(t)\langle v, u(t) \rangle\,dt \\
   &\quad + \int_\tau^T \varphi(t)\,a(v, u(t))\,dt \\
   &= \int_\tau^T \varphi(t)\langle v, F(t) \rangle\,dt .
   \end{aligned}
   $$
4. (Invisible sources) $u$ is a weak solution for $F$ exactly when it is a weak solution for $\operatorname{proj}_{H_0}F$.
5. (Test by coefficients) Let $u$ satisfy (a) and let $u(t) \in H_0$ for all $t$. Then $u$ is a weak solution exactly when, for all $k \in I$ and $t \in (0, T]$,
   $$
   c_k'(t) = -\lambda_kc_k(t) + F_k(t) .
   $$
:::

## 직관

열방정식 $\partial_tu = \operatorname{lap} u + F$에 경계에서 $0$인 함수 $v$를 곱해 공간에서 적분하고 부분적분하면 $u$의 두 번 미분이 사라지고
$$
\frac{d}{dt}\int_\Omega vu + \int_\Omega \langle \operatorname{grad} v, \operatorname{grad} u \rangle = \int_\Omega vF
$$
만 남습니다. 이 식은 $u$가 공간에서 한 번 약하게 미분되기만 하면 읽을 수 있습니다. 약해의 정의는 이 식을 그대로 가져온 것입니다. 시각은 보통 변수로 남겨 두고 공간만 약하게 읽습니다.

형식 $a$에 무엇을 넣느냐에 따라 여러 문제가 한꺼번에 다루어집니다. $\mathbf{H}^1_0(\Omega)$와 $\langle \mathsf{D}v, \mathsf{D}w \rangle$이면 경계 온도가 $0$인 열방정식이고, [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (4)의 $a_\gamma$이면 전도율이 $\gamma(x)$인 물체의 열방정식 $\partial_tu = \operatorname{div}(\gamma\operatorname{grad} u) + F$입니다. $\gamma$는 물질이 바뀌는 면에서 끊겨도 됩니다.

(5)는 이 모든 문제가 고유벡터의 방향에서는 같은 모양이라는 말입니다. 방향 $e_k$마다 상미분방정식 하나가 있고 서로 섞이지 않습니다. [[sturm-liouville-heat-equation|스튀름–리우빌 문제]]의 급수 풀이에서 한 일을, 고유함수의 모양을 모르는 영역과 계수에서도 그대로 할 수 있습니다.

초깃값의 조건은 연속성으로만 들어갑니다. $f$는 $V$의 원소가 아니어도 되고, 경계에서 $0$이 아닌 함수가 주는 원소여도 됩니다. 그 대신 방정식은 $t > 0$에서만 요구합니다.

## 증명

:::idea
시험벡터로 $e_k$를 넣으면 계수의 방정식이 나오고, 1계 선형 방정식이므로 계수가 자료로 정해진다. 거꾸로 계수의 방정식만 알 때는 $\lambda_kc_k(t)^2$의 꼬리를 시각에 대하여 고르게 누른다. 그러면 $u(t) \in V$이고, $\langle v, u \rangle$의 급수를 항마다 미분할 수 있다. (2)는 고전적 해를 시각에 대하여 적분하면 정상 방정식의 해가 된다는 것을 써서 (5)로 돌린다.
:::

:::hint
$\lambda\bigl(\int_0^t e^{-\lambda(t - s)}G(s)\,ds\bigr)^2$을 $\int_0^t G^2$의 상수배로 누르되 상수가 $\lambda$에 상관없게 하라.
:::

:::hint
(2)에서 $w(x) = \int_s^t u(x, r)\,dr$의 라플라시안은 무엇인가? 그것은 $\Omega$에서 유계인가?
:::

:::proof
고유계 항목의 (1)에 의해 $\lambda_k > 0$이고, $\{e_k\}$가 $H_0$의 정규직교 기저라는 것과 $V$의 벡터의 펼치기는 그 (3)이다. $v \in V$의 계수는 그 항목의 $c_k(v)$와 같고 여기서는 $v_k$로 쓴다.

**(1).** $v = e_k$를 (다)에 넣으면 $a(e_k, u(t)) = \lambda_kc_k(t)$이므로 $(0, T]$에서 $c_k' = -\lambda_kc_k + F_k$이다. 따라서 $(0, T]$에서 $e^{\lambda_kt}c_k(t)$의 도함수는 연속함수 $e^{\lambda_kt}F_k(t)$이다. $c_k$는 $[0, T]$에서 연속이고 $c_k(0) = f_k$이므로, $[\tau, t]$에서 적분하고 $\tau \to 0$으로 보내면
$$
e^{\lambda_kt}c_k(t) = f_k + \int_0^t e^{\lambda_ks}F_k(s)\,ds
$$
이다. $u(0) = f \in H_0$이고 $t > 0$이면 $u(t) \in V \subseteq H_0$이므로 $u(t) = \sum_{k \in I}c_k(t)e_k$이고, $u$는 $f$와 $F$로 정해진다.

**(5).** 약해이면 계수의 방정식이 성립하는 것은 (1)의 첫 문장에서 보았다. 거꾸로 (가)와 $u(t) \in H_0$, 계수의 방정식을 가정하자. (1)의 계산은 계수의 방정식과 연속성만 썼으므로 $c_k$는 (1)의 식으로 주어진다.

*꼬리의 어림.* $0 < t \le T$라 하자. 연속함수의 적분 내적([[normed-space-examples|노름공간의 예]])에 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]을 쓰면
$$
\begin{aligned}
&\lambda_k\Bigl(\int_0^t e^{-\lambda_k(t - s)}F_k(s)\,ds\Bigr)^2 \\
&\quad \le \lambda_k\int_0^t e^{-2\lambda_k(t - s)}\,ds\int_0^t F_k^2 \\
&\quad \le \frac{1}{2}\int_0^t F_k^2
\end{aligned}
$$
이다. 함수 $xe^{-2tx}$($x \ge 0$)의 최댓값은 $x = \frac{1}{2t}$에서의 $\frac{1}{2et}$이므로 $\lambda_ke^{-2\lambda_kt} \le \frac{1}{2et}$이다. $(p + q)^2 \le 2p^2 + 2q^2$이므로, $0 < \tau \le t \le T$이면 다음이 성립한다. 이것을 (꼬리 어림)이라 하자.
$$
\lambda_kc_k(t)^2 \le \frac{1}{e\tau}f_k^2 + \int_0^T F_k^2
$$
시각의 힐베르트 공간 값 함수의 (3)을 $F$에 쓰면 $\sum_{k > N}F_k(t)^2$은 $[0, T]$에서 $0$으로 고르게 수렴한다. 자연수 $N < N'$에서
$$
\begin{aligned}
\sum_{N < k \le N'}\int_0^T F_k^2 &= \int_0^T \sum_{N < k \le N'}F_k^2 \\
&\le T\sup_{0 \le t \le T}\sum_{k > N}F_k(t)^2
\end{aligned}
$$
이므로 $\sum_{k > N}\int_0^T F_k^2$은 이 상한의 $T$배 이하이고 $N \to \infty$일 때 $0$으로 간다. $\sum_k f_k^2 \le \lVert f \rVert^2$이므로, (꼬리 어림)에 의해
$$
\sum_{k > N}\lambda_kc_k(t)^2
$$
은 $[\tau, T]$에서 $0$으로 고르게 수렴한다. $I$가 유한하면 $N$이 클 때 이 합은 $0$이다.

*(나)와 (다).* 방금 본 것에서 $\sum_k\lambda_kc_k(t)^2 < \infty$이고 $u(t) \in H_0$이므로 고유계 항목의 (4)의 (ii)에 의해 $0 < t \le T$에서 $u(t) \in V$이다. $v \in V$라 하자. 그 항목의 (3)에 의해
$$
a(v, u(t)) = \sum_{k \in I}\lambda_kv_kc_k(t)
$$
이고, 코시–슈바르츠 부등식에 의해 그 꼬리는
$$
\begin{aligned}
&\Bigl|\sum_{k > N}\lambda_kv_kc_k(t)\Bigr| \\
&\quad \le \Bigl(\sum_{k > N}\lambda_kv_k^2\Bigr)^{1/2} \\
&\qquad \cdot \Bigl(\sum_{k > N}\lambda_kc_k(t)^2\Bigr)^{1/2}
\end{aligned}
$$
이므로 이 급수는 $[\tau, T]$에서 고르게 수렴한다. 따라서 $a(v, u(\cdot))$는 $[\tau, T]$에서 연속이다. $\tau$는 아무 양수이므로 $(0, T]$에서 연속이다. 마찬가지로 $v \in H_0$이므로 $\langle v, F(t) \rangle = \sum_k v_kF_k(t)$이고 이 급수는 $[0, T]$에서 고르게 수렴한다. 부분합
$$
g_N(t) = \sum_{k \le N}v_kc_k(t)
$$
는 $\langle v, u(t) \rangle$로 수렴하고, $[\tau, T]$에서 연속미분가능하며 $g_N' = \sum_{k \le N}v_k(-\lambda_kc_k + F_k)$는 $-a(v, u) + \langle v, F \rangle$로 고르게 수렴한다. [[uniform-convergence-and-derivative|고른 수렴과 도함수]]의 (4)에 의해 $[\tau, T]$에서 $\langle v, u \rangle' = -a(v, u) + \langle v, F \rangle$이다. $\tau$를 줄이면 $(0, T]$의 모든 점에서 (다)를 얻는다.

**(2).** [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (1)에 의해 이 $V$, $H$, $a$는 틀의 가정을 만족하고, [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (2)에 의해 $H_0 = \mathbf{L}^2(\Omega)$이다. $u(\cdot, t)$가 주는 원소를 $\mathbf{u}(t)$라 하자. 시각의 힐베르트 공간 값 함수의 (4)의 (i)에 의해 $\mathbf{u}$와 $F$는 $C([0, T]; H)$의 원소이고 (가)가 성립한다. (5)에 의해 계수의 방정식만 보이면 된다.

$0 < s < t < T$라 하고 $w(x) = \int_s^t u(x, r)\,dr$로 두자. 그 항목의 (4)의 (ii)에 의해 $w$는 $\overline{\Omega}$에서 연속이고, $\partial\Omega$에서 $0$이다. $\Omega \times [s, t]$에서 $\partial_ju$와 $\partial_i\partial_ju$가 연속이므로 [[leibniz-integral-rule|적분 기호 아래의 미분]]의 (1)을 변수마다 쓰면 $\Omega$에서 $\partial_jw = \int_s^t \partial_ju\,dr$, $\partial_i\partial_jw = \int_s^t \partial_i\partial_ju\,dr$이고, [[partial-derivatives-of-improper-parameter-integrals|이상적분으로 정한 함수의 편도함수]]의 (2)에 의해 이들은 연속이다. 따라서 $w$는 $\Omega$에서 두 번 연속미분가능하고
$$
\begin{aligned}
\operatorname{lap} w(x) &= \int_s^t (\partial_tu - F_0)(x, r)\,dr \\
&= u(x, t) - u(x, s) \\
&\quad - \int_s^t F_0(x, r)\,dr
\end{aligned}
$$
이다. 오른쪽은 $\overline{\Omega}$에서 연속이므로 유계이고, [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)에 의해 $\mathcal{R}^2(\Omega)$의 원소이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이고 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $a(v, J_\Omega w) = -\langle v, J_\Omega(\operatorname{lap} w) \rangle$이다. $v = e_k$를 넣고, 시각의 힐베르트 공간 값 함수의 (4)의 (ii)를 $u$와 $F_0$에 쓰면
$$
\begin{aligned}
\lambda_k\int_s^t c_k(r)\,dr &= -c_k(t) + c_k(s) \\
&\quad + \int_s^t F_k(r)\,dr
\end{aligned}
$$
이다. 양쪽은 $0 \le s \le t \le T$에서 $s$와 $t$에 대하여 연속이므로 이 식은 $0 \le s \le t \le T$에서 성립한다. $s = 0$으로 두고 $t$로 미분하면 계수의 방정식이다.

**(3).** $u$가 약해이면 $u(t) \in H_0$이므로 (5)의 증명에서 본 대로 $a(v, u(\cdot))$는 $(0, T]$에서 연속이다. 이제 뒤의 가정을 두고 $v \in V$를 잡아 $g = \langle v, u(\cdot) \rangle$, $m = \langle v, F(\cdot) \rangle - a(v, u(\cdot))$로 두자. 둘 다 $(0, T]$에서 연속이다. 적분한 식은
$$
\int_\tau^T (m\varphi + g\varphi') = 0
$$
이다. $g' = m$이 $(0, T]$에서 성립하면 피적분함수는 $(g\varphi)'$이므로 적분은 $0$이다. 거꾸로 모든 $\varphi$에서 적분이 $0$이면 [[du-bois-reymond-lemma|뒤부아레몽의 보조정리]]의 (3)과 (4)의 (ii)에 의해 $g$는 $[\tau, T]$에서 연속미분가능하고 $g' = m$이다. $\tau$는 아무 수이므로 $(0, T]$에서 $g' = m$이고, 이것이 (다)이다.

**(4).** $v \in V$이면 $v \in H_0$이므로 $\langle v, F(t) \rangle = \langle v, \operatorname{proj}_{H_0}F(t) \rangle$이다. $\lVert \operatorname{proj}_{H_0}F(s) - \operatorname{proj}_{H_0}F(t) \rVert \le \lVert F(s) - F(t) \rVert$이므로 $\operatorname{proj}_{H_0}F \in C([0, T]; H)$이다. 두 열원에 대한 조건 (가), (나), (다)는 같은 말이다.
:::

## 예시와 반례

:::example[물질이 바뀌는 막대]
$\Omega = (0, 1)$이고 $\gamma$가 $(0, \frac{1}{2})$에서 $1$, $[\frac{1}{2}, 1)$에서 $4$라 합시다. $V = \mathbf{H}^1_0(\Omega)$와 $a_\gamma(v, w) = \langle \mathsf{D}v, \mathsf{M}_\gamma\mathsf{D}w \rangle$는 틀의 가정을 만족합니다($\mathsf{M}_\gamma$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]). 고유벡터를 구해 봅시다. 왼쪽에서 $\sin\omega x$, 오른쪽에서 $B\sin\frac{\omega(1 - x)}{2}$는 각각 $-w'' = \omega^2w$와 $-4w'' = \omega^2w$의 해이고 바깥 끝에서 $0$입니다. $x = \frac{1}{2}$에서 온도와 열의 흐름이 이어져야 하므로
$$
\begin{aligned}
\sin\tfrac{\omega}{2} &= B\sin\tfrac{\omega}{4}, \\
\omega\cos\tfrac{\omega}{2} &= -2B\omega\cos\tfrac{\omega}{4}
\end{aligned}
$$
입니다. 이 두 식이 성립할 때 두 조각을 이은 함수는 연속이고 조각마다 매끄러우며 양 끝에서 $0$이므로 $V$의 원소 $e$를 줍니다. 구간마다 부분적분하면 $x = \frac{1}{2}$에서 나오는 항이 지워져, 모든 $v \in V$에서 $a_\gamma(v, e) = \omega^2\langle v, e \rangle$입니다. $y = \frac{\omega}{4}$로 두면 첫째 식은 $\sin y \ne 0$일 때 $B = 2\cos y$이고, 둘째 식은 $2\cos^2y - 1 = -4\cos^2y$, 곧 $\cos^2y = \frac{1}{6}$입니다. 가장 작은 것은 $y = \arccos\frac{1}{\sqrt{6}} = 1.15026$이고 $\lambda = \omega^2 = 16y^2 = 21.170$입니다. 이 방향의 계수는 열원이 없을 때 $e^{-21.170\,t}$로 줄어듭니다. 전도율이 어디서나 $1$일 때의 $\pi^2 = 9.870$과 어디서나 $4$일 때의 $4\pi^2 = 39.478$ 사이에 있습니다.
:::

:::example[노이만 조건]
경계로 열이 드나들지 않는 문제에서는 $V = \mathbf{H}^1(\Omega)$, $H = \mathbf{L}^2(\Omega)$로 둡니다. 포함사상이 콤팩트 작용소인 유계 열린집합을 생각합니다. $\langle \mathsf{D}v, \mathsf{D}w \rangle$만으로는 상수함수에서 값이 $0$이므로 강압적이지 않습니다. 형식을
$$
a(v, w) = \langle \mathsf{D}v, \mathsf{D}w \rangle + \langle v, w \rangle
$$
로 두고 미지의 함수를 $z(t) = e^{-t}u(t)$로 바꿉니다. $z$가 열원 $e^{-t}F(t)$에 대한 약해이면 $u$는 $\frac{d}{dt}\langle v, u \rangle + \langle \mathsf{D}v, \mathsf{D}u \rangle = \langle v, F \rangle$을 만족합니다. 고윳값은 [[neumann-eigenvalues|노이만 고윳값]] $\mu_k$에 $1$을 더한 것이고, $u$의 계수는 $e^t \cdot e^{-(\mu_k + 1)t} = e^{-\mu_kt}$의 꼴로 움직입니다. 상수함수의 방향은 고윳값이 $0$이므로, 그 방향의 계수, 곧 전체 열량은 열원이 없으면 변하지 않습니다.
:::

:::example[유한차원이면 연립 상미분방정식]
$V = H = \mathbb{R}^d$이고 $a(v, w) = \langle v, Kw \rangle$이며 $K$가 대칭인 양의 정부호 행렬이면, 약해는 $u' + Ku = F$의 해입니다. 약해의 정의는 시험벡터를 다 넣어 상미분방정식을 적은 것입니다.
:::

:::counterexample[시각 0에서의 연속을 뺄 때]
(가)에서 $u$의 연속을 $(0, T]$에서만 요구하고 $u(0) = f$는 그대로 두면 유일성이 사라집니다. $F = 0$, $f = 0$이라 합시다. $u(0) = 0$이고 $t > 0$에서 $u(t) = e^{-\lambda_1t}e_1$이면 $u(0) = f$와 (나), (다)가 모두 성립합니다. 값이 늘 $0$인 함수도 그렇습니다. 초깃값과 방정식을 잇는 것은 $t = 0$에서의 연속뿐입니다.
:::

:::counterexample[폐포 밖의 초깃값]
$f \in H$가 $H_0$의 원소가 아니면 (가)와 (나)를 함께 만족하는 $u$가 없습니다. $t \to 0$일 때 $u(t) \in V$가 $f$로 수렴하면 $f \in H_0$이기 때문입니다. $H = \mathbf{L}^2((0, 1))$이고 $V$가 $x = \frac{1}{2}$에 대하여 대칭인 $\mathbf{H}^1_0((0, 1))$의 원소 전체이면 $H_0$의 원소는 모두 대칭이므로 $\sin2\pi x$가 주는 원소를 초깃값으로 둘 수 없습니다.
:::

## 확인 질문

:::check[초깃값이 경계에서 0이 아니어도 되는가]
$\Omega = (0, 1)$의 디리클레 문제에서 $f$가 상수함수 $1$이 주는 원소이면 틀의 가정에 맞습니까? $F = 0$일 때 약해의 계수 $c_k(t)$는 무엇입니까?

---

맞습니다. $H_0 = \mathbf{L}^2(\Omega)$이므로 $f \in H_0$입니다. $f \notin V$인 것은 상관없습니다. $e_k$가 $\sqrt{2}\sin k\pi x$가 주는 원소이면 $f_k = \frac{\sqrt{2}(1 - (-1)^k)}{k\pi}$이고 $c_k(t) = e^{-k^2\pi^2t}f_k$입니다.
:::

:::check[형식이 시각에 따라 변하면]
$a$가 $t$에 따라 변하면 (1)의 증명은 어디에서 멈춥니까?

---

$a(t; e_k, u(t)) = \lambda_kc_k(t)$에서 멈춥니다. 고유벡터가 시각마다 달라지면 $a(t; e_k, u(t))$에 다른 계수가 섞여 들어와 방정식이 계수마다 나뉘지 않습니다. 그런 문제는 계수 대신 에너지의 어림으로 다룹니다.
:::
