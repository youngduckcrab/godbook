---
title: 유계가 아닌 함수를 𝐋² 에서 곱하기
title_en: Multiplying Elements of 𝐋² by Unbounded Functions
aliases: [유계가 아닌 곱셈 작용소, 최대 곱셈 작용소, unbounded multiplication operator, maximal multiplication operator]
kind: theorem
field: functional-analysis
msc: ["47B25", "47B38"]
level: grad
summary: "유계가 아닌 함수 g 와 𝐋² 의 원소 u 의 곱 gu 가 언제 𝐋² 에 있는지를 시험함수로 정한다. 그런 u 의 집합은 조밀하고, 곱하는 작용소는 닫혀 있으며, g 가 실수값이면 exp(−itg) 를 곱하는 작용소들이 유니터리 군을 이룬다."
requires: [complex-conjugate, modulus-of-complex-number, real-power, weighted-am-gm-inequality, mean-value-theorem, derivative-and-monotonicity, derivative-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, properties-of-integral-of-complex-valued-function, monotone-convergence-theorem, hilbert-space, orthogonal-decomposition-of-a-hilbert-space, integral-on-an-open-set, complex-valued-integrals-over-open-sets, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, change-of-variables-in-l2, mollification-in-l2, complex-l2-and-sobolev-spaces]
proof: full
sources:
  - ref: moretti-foundations-of-quantum-mechanics
    loc: "1.5절, 식 (15)와 (16) (p.14); 2.1절, Example 44 (1) (pp.26–27)"
    checked: original
    note: "출처는 실직선의 위치 작용소와 ℝⁿ 의 m축 위치 작용소를 다룬다. 정의역은 x_mψ 가 제곱적분가능한 ψ 전체이고, 이 작용소가 자기수반이며 C₀^∞ 와 슈바르츠 공간이 core 라는 것을 말한다. 출처는 르베그 적분의 L² 에서 쓰고 일반 결과를 인용한다. 이 항목은 곱하는 함수를 상자마다 적분가능한 함수로 넓히고, 정의역을 시험함수와의 내적으로 정한다. 증명은 이 사이트에서 썼다."
  - ref: laugesen-spectral-theory-pde
    loc: "17장 Selfadjoint operators, Domains and inverses of (unbounded) operators 절 (p.102)"
    checked: original
    note: "정의역이 공간 전체가 아닌 선형 작용소와 그 역작용소를 정하는 말과, −Δ + 1 의 역을 푸리에 변환 쪽의 곱셈으로 적는 예가 있다. (7)에서 1/g 를 곱해 거꾸로 가는 방법이 이 예와 같다. 증명은 이 사이트에서 썼다."
  - ref: laugesen-harmonic-analysis
    loc: "24장 Uncertainty principles, Example 24.5 (p.145)"
    checked: original
    note: "ℝ 의 위치 작용소를 xf 가 제곱적분가능한 f 전체에서 정하고 수반작용소가 자신과 같다고 적는다. n = 1 이고 g(x) = x 인 𝖬_g 와 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbf{L}^2(\Omega; \mathbb{C})$, $\mathcal{R}^2(\Omega; \mathbb{C})$, $C_c(\Omega; \mathbb{C})$, $C_c^\infty(\Omega; \mathbb{C})$, $J_\Omega f$와 복소수값 유계 함수를 곱하는 작용소 $\mathsf{M}_g$, 실수부와 허수부에서 정한 $\operatorname{res}_V$, $\operatorname{ext}_\Omega$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이다. 내적은 첫째 자리에 대하여 선형이다. 상자마다 적분가능과 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]], 복소수값 함수의 것은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]], 무시할 수 있는 집합은 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]], 양수의 실수 거듭제곱은 [[real-power]]의 것이고 $e = \exp(1)$이다. $\Omega$는 $\mathbb{R}^n$의 열린집합이고, $g, h : \Omega \to \mathbb{C}$는 상자마다 적분가능한 함수이다. $g$는 $\Omega$에 포함되는 콤팩트 집합마다 유계이지만 $\Omega$에서는 유계가 아니어도 된다. 폐포가 $\Omega$에 포함되는 콤팩트 집합인 열린집합 $V$를 이 항목에서 $\Omega$의 **안쪽 열린집합**이라 한다.

**곱 $gu$.** $u \in \mathbf{L}^2(\Omega; \mathbb{C})$라 하자. 모든 $\varphi \in C_c(\Omega; \mathbb{C})$에서
$$
\langle w, J_\Omega\varphi \rangle = \langle u, J_\Omega(\overline{g}\varphi) \rangle
$$
인 $w \in \mathbf{L}^2(\Omega; \mathbb{C})$가 있을 때 "**$gu$가 $\mathbf{L}^2$에 있다**"고 한다. 이런 $w$는 많아야 하나이고, 그것을 $gu$ 또는 $\mathsf{M}_gu$로 쓴다. 이런 $u$ 전체의 집합을 $D(\mathsf{M}_g)$로 쓴다.

**빠진 점이 있는 함수.** $N$이 $\Omega$에서 뺄 수 있는 집합이고 $g$가 $\Omega - N$에서만 정해져 그곳에서 상자마다 적분가능하면, $\Omega - N$에서 $g\operatorname{res}_{\Omega - N}u$가 있을 때 $gu = \operatorname{ext}_\Omega(g\operatorname{res}_{\Omega - N}u)$로 정한다. $\operatorname{res}_{\Omega - N}$은 $\mathbf{L}^2(\Omega; \mathbb{C})$에서 $\mathbf{L}^2(\Omega - N; \mathbb{C})$로 가는, 내적을 보존하는 전단사이고 $\operatorname{ext}_\Omega$가 그 역이다. 그래서 아래의 (1)–(6)을 열린집합 $\Omega - N$에 쓴 결과가 그대로 $gu$의 성질이 된다. $g$가 $\Omega$에서도 상자마다 적분가능하면 두 정의는 같다.

다음이 성립한다. $u, v, w \in \mathbf{L}^2(\Omega; \mathbb{C})$이다.

1. (**판정**)
   - (i) 다음 셋은 서로 같다. (가) $w = gu$이다. (나) 위의 등식이 모든 $\varphi \in C_c^\infty(\Omega; \mathbb{C})$에서 성립한다. (다) $\Omega$의 모든 안쪽 열린집합 $V$에서 $\operatorname{res}_Vw = \mathsf{M}_{g|_V}\operatorname{res}_Vu$이다.
   - (ii) $(V_m)$이 $V_m \subseteq V_{m+1}$인 안쪽 열린집합의 열이고 $\Omega$에 포함되는 모든 콤팩트 집합이 어떤 $V_m$에 포함된다고 하자. $gu$가 $\mathbf{L}^2$에 있는 것은 정확히 수열 $\lVert \mathsf{M}_{g|_{V_m}}\operatorname{res}_{V_m}u \rVert$이 유계일 때이다. 그때 이 수열은 단조증가하며 $\lVert gu \rVert$로 수렴하고, $\operatorname{ext}_\Omega(\mathsf{M}_{g|_{V_m}}\operatorname{res}_{V_m}u)$는 $gu$로 수렴한다. 이런 열 $(V_m)$은 있다.
2. (**함수와 연산**)
   - (i) $g$가 유계이면 $D(\mathsf{M}_g) = \mathbf{L}^2(\Omega; \mathbb{C})$이고 $\mathsf{M}_g$는 유계 함수를 곱하는 작용소와 같다.
   - (ii) $f \in \mathcal{R}^2(\Omega; \mathbb{C})$이면, $gJ_\Omega f$가 $\mathbf{L}^2$에 있는 것은 정확히 $gf \in \mathcal{R}^2(\Omega; \mathbb{C})$일 때이다. 그때 $gJ_\Omega f = J_\Omega(gf)$이다.
   - (iii) 실수 $C \ge 0$이 $|h| \le C(1 + |g|)$를 만족하면 $D(\mathsf{M}_g) \subseteq D(\mathsf{M}_h)$이고 $u \in D(\mathsf{M}_g)$에서 $\lVert hu \rVert^2 \le 2C^2(\lVert u \rVert^2 + \lVert gu \rVert^2)$이다. $|h| \le C|g|$이면 $\lVert hu \rVert \le C\lVert gu \rVert$이다.
   - (iv) $g_1, \dots, g_q$가 상자마다 적분가능하고 $|h|^2 = |g_1|^2 + \cdots + |g_q|^2$이면, $hu$가 $\mathbf{L}^2$에 있는 것은 정확히 $g_1u, \dots, g_qu$가 모두 $\mathbf{L}^2$에 있을 때이다. 그때 $\lVert hu \rVert^2 = \sum_{j=1}^{q} \lVert g_ju \rVert^2$이다.
   - (v) $gu$가 $\mathbf{L}^2$에 있으면, $(hg)u$가 $\mathbf{L}^2$에 있는 것은 정확히 $h(gu)$가 $\mathbf{L}^2$에 있을 때이고, 그때 둘은 같다.
   - (vi) $D(\mathsf{M}_g)$는 부분공간이고 $\mathsf{M}_g$는 그 위에서 선형이다. $gu$와 $hu$가 $\mathbf{L}^2$에 있으면 $(g + h)u = gu + hu$이다.
   - (vii) 무시할 수 있는 집합 밖에서 $g = h$이면 $\mathsf{M}_g = \mathsf{M}_h$이다. $gu$가 $\mathbf{L}^2$에 있으면 $\overline{g}\,\overline{u}$도 그렇고 $\overline{gu} = \overline{g}\,\overline{u}$이다.
   - (viii) $W \subseteq \Omega$가 열린집합이라 하자. $gu$가 $\mathbf{L}^2$에 있으면 $\operatorname{res}_W(gu) = g|_W\operatorname{res}_Wu$이다. $z \in \mathbf{L}^2(W; \mathbb{C})$이고 $g|_Wz$가 $\mathbf{L}^2$에 있으면 $g\operatorname{ext}_\Omega z = \operatorname{ext}_\Omega(g|_Wz)$이다. 두 식에는 오른쪽이 $\mathbf{L}^2$에 있다는 말, 둘째 식의 왼쪽이 $\mathbf{L}^2$에 있다는 말이 들어 있다.
   - (ix) $\Omega = \mathbb{R}^n$이고 $T(x) = Ax + b$이며 $A$가 가역이라 하자. $gu$가 $\mathbf{L}^2$에 있는 것은 정확히 $(g \circ T)\,T^*u$가 $\mathbf{L}^2$에 있을 때이고, 그때 $T^*(gu) = (g \circ T)\,T^*u$이다. $T^*$는 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 당김을 실수부와 허수부에 쓴 것이다. $g$가 뺄 수 있는 집합 $N$ 밖에서만 정해졌을 때에도 같고, 그때 $g \circ T$는 $T^{-1}(N)$ 밖에서 정해진다.
3. (**닫혀 있음과 수반**)
   - (i) $D(\mathsf{M}_g)$는 $J_\Omega\varphi$($\varphi \in C_c(\Omega; \mathbb{C})$)를 모두 품고, $\mathbf{L}^2(\Omega; \mathbb{C})$에서 조밀하다.
   - (ii) $D(\mathsf{M}_g)$의 수열 $(u_l)$이 $u$로, $(gu_l)$이 $w$로 수렴하면 $u \in D(\mathsf{M}_g)$이고 $gu = w$이다. $D(\mathsf{M}_g)$는 내적 $\langle u, v \rangle + \langle gu, gv \rangle$로 힐베르트 공간이고, 그 안에서 $\{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega; \mathbb{C})\}$는 조밀하다.
   - (iii) $D(\mathsf{M}_{\overline{g}}) = D(\mathsf{M}_g)$이고, $u, v \in D(\mathsf{M}_g)$이면 $\langle gu, v \rangle = \langle u, \overline{g}v \rangle$이다.
   - (iv) 모든 $\varphi \in C_c^\infty(\Omega; \mathbb{C})$에서 $\langle gJ_\Omega\varphi, v \rangle = \langle J_\Omega\varphi, w \rangle$이면 $v \in D(\mathsf{M}_g)$이고 $\overline{g}v = w$이다.
4. (**보간**) $g$의 값이 $0$ 이상인 실수이고 $0 < \theta < 1$이면 $g^\theta$는 상자마다 적분가능하고($0^\theta = 0$으로 둔다), $u \in D(\mathsf{M}_g)$일 때 $g^\theta u$가 $\mathbf{L}^2$에 있으며
   $$
   \lVert g^\theta u \rVert \le \lVert u \rVert^{1-\theta}\,\lVert gu \rVert^\theta
   $$
   이다.
5. (**극한**) $g_1, g_2, \dots$와 $g_\infty$가 상자마다 적분가능한 함수 $\Omega \to \mathbb{C}$이고, 실수 $C \ge 0$이 모든 $l$에서 $|g_l| \le C(1 + |g|)$를 만족하며, $\Omega$에 포함되는 콤팩트 집합마다 그 위에서 $g_l$이 $g_\infty$로 고르게 수렴한다고 하자. $u \in D(\mathsf{M}_g)$이면 $g_lu$와 $g_\infty u$가 $\mathbf{L}^2$에 있고 $g_lu$는 $g_\infty u$로 수렴한다. 번호 $l$ 대신 실수 $p$가 어떤 $p_0$으로 가는 경우에도 같다.
6. (**군과 반군**) $g$의 값이 실수라 하자.
   - (i) 실수 $t$에 대하여 $U(t) = \mathsf{M}_{\exp(-itg)}$는 전사인 유니터리 작용소이고 $U(s + t) = U(s)U(t)$, $U(0) = 1$이며, $u$마다 $t$를 $U(t)u$로 보내는 사상은 연속이다.
   - (ii) 다음 셋은 서로 같다. (가) $u \in D(\mathsf{M}_g)$이다. (나) $\eta \to 0$일 때 $\frac{1}{\eta}(U(\eta)u - u)$가 수렴한다. (다) $0 < |\eta| \le 1$에서 $\frac{1}{\eta}(U(\eta)u - u)$의 노름이 유계이다. 이때 (나)의 극한은 $-igu$이다.
   - (iii) $u \in D(\mathsf{M}_g)$이면 모든 $t$에서 $U(t)u \in D(\mathsf{M}_g)$이고 $gU(t)u = U(t)gu$이며, $\eta \to 0$일 때 $\frac{1}{\eta}(U(t + \eta)u - U(t)u)$는 $-igU(t)u$로 수렴한다. 이 극한은 $t$에 대하여 연속이다.
   - (iv) 여기에 더해 $g \ge 0$이면 $t \ge 0$에 대한 $S(t) = \mathsf{M}_{\exp(-tg)}$는 $\lVert S(t)u \rVert \le \lVert u \rVert$, $S(s + t) = S(s)S(t)$, $S(0) = 1$을 만족하고 $t$를 $S(t)u$로 보내는 사상은 $[0, \infty)$에서 연속이다. (ii)와 (iii)은 $U$를 $S$로, $-ig$를 $-g$로 바꾸고 $\eta$를 $(0, 1]$에서, $t$와 $t + \eta$를 $[0, \infty)$에서 잡으면 성립한다.
   - (v) $g \ge 0$이고 $t > 0$, $p > 0$이면 모든 $u \in \mathbf{L}^2(\Omega; \mathbb{C})$에서 $g^pS(t)u$가 $\mathbf{L}^2$에 있고
     $$
     \lVert g^pS(t)u \rVert \le \Bigl(\frac{p}{et}\Bigr)^p\lVert u \rVert
     $$
     이며, $\eta \to 0$일 때 $\frac{1}{\eta}(S(t + \eta)u - S(t)u)$는 $-gS(t)u$로 수렴한다.
7. (**나누기**) $N$이 $\Omega$에서 뺄 수 있는 집합이고 $g : \Omega - N \to \mathbb{C}$가 연속이며 $0$을 값으로 갖지 않는다고 하자. $gu = 0$이면 $u = 0$이다. $1/g$가 $\Omega - N$에서 유계이면 $u$를 $gu$로 보내는 사상은 $D(\mathsf{M}_g)$에서 $\mathbf{L}^2(\Omega; \mathbb{C})$로 가는 전단사이고, 그 역은 $\mathsf{M}_{1/g}$이다.
:::

:::english
$\mathbf{L}^2(\Omega; \mathbb{C})$, $\mathcal{R}^2(\Omega; \mathbb{C})$, $C_c(\Omega; \mathbb{C})$, $C_c^\infty(\Omega; \mathbb{C})$, $J_\Omega f$, the operator $\mathsf{M}_g$ of multiplication by a bounded complex-valued function, and $\operatorname{res}_V$, $\operatorname{ext}_\Omega$ acting on real and imaginary parts are those of the entry on complex-valued $\mathbf{L}^2$ and Sobolev spaces. Inner products are linear in the first slot. Integrable on every box and removable sets are those of the entry on integrals over open sets, for complex-valued functions those of the entry on complex-valued integrals over open sets, negligible sets are those of the entry on multiplication by bounded functions, real powers of positive numbers are those of the entry on real powers, and $e = \exp(1)$. $\Omega$ is an open set of $\mathbb{R}^n$ and $g, h : \Omega \to \mathbb{C}$ are integrable on every box. $g$ is bounded on each compact subset of $\Omega$ but need not be bounded on $\Omega$. In this entry an open set $V$ whose closure is a compact subset of $\Omega$ is called an **inner open set** of $\Omega$.

**The product $gu$.** Let $u \in \mathbf{L}^2(\Omega; \mathbb{C})$. If there is $w \in \mathbf{L}^2(\Omega; \mathbb{C})$ with
$$
\langle w, J_\Omega\varphi \rangle = \langle u, J_\Omega(\overline{g}\varphi) \rangle
$$
for all $\varphi \in C_c(\Omega; \mathbb{C})$, we say that **$gu$ is in $\mathbf{L}^2$**. There is at most one such $w$; it is written $gu$ or $\mathsf{M}_gu$. The set of all such $u$ is written $D(\mathsf{M}_g)$.

**Functions with missing points.** If $N$ is removable in $\Omega$ and $g$ is defined only on $\Omega - N$ and is integrable on every box there, then, when $g\operatorname{res}_{\Omega - N}u$ exists on $\Omega - N$, we put $gu = \operatorname{ext}_\Omega(g\operatorname{res}_{\Omega - N}u)$. $\operatorname{res}_{\Omega - N}$ is an inner-product-preserving bijection from $\mathbf{L}^2(\Omega; \mathbb{C})$ to $\mathbf{L}^2(\Omega - N; \mathbb{C})$ with inverse $\operatorname{ext}_\Omega$. Hence (1)–(6) below, applied to the open set $\Omega - N$, are properties of $gu$ as they stand. If $g$ is also integrable on every box of $\Omega$, the two definitions agree.

The following hold. Here $u, v, w \in \mathbf{L}^2(\Omega; \mathbb{C})$.

1. (**Criterion**)
   - (i) The following three are equivalent. (a) $w = gu$. (b) The identity above holds for all $\varphi \in C_c^\infty(\Omega; \mathbb{C})$. (c) $\operatorname{res}_Vw = \mathsf{M}_{g|_V}\operatorname{res}_Vu$ for every inner open set $V$ of $\Omega$.
   - (ii) Let $(V_m)$ be a sequence of inner open sets with $V_m \subseteq V_{m+1}$ such that every compact subset of $\Omega$ is contained in some $V_m$. Then $gu$ is in $\mathbf{L}^2$ exactly when the sequence $\lVert \mathsf{M}_{g|_{V_m}}\operatorname{res}_{V_m}u \rVert$ is bounded. In that case the sequence increases and converges to $\lVert gu \rVert$, and $\operatorname{ext}_\Omega(\mathsf{M}_{g|_{V_m}}\operatorname{res}_{V_m}u)$ converges to $gu$. Such a sequence $(V_m)$ exists.
2. (**Functions and operations**)
   - (i) If $g$ is bounded, then $D(\mathsf{M}_g) = \mathbf{L}^2(\Omega; \mathbb{C})$ and $\mathsf{M}_g$ is the operator of multiplication by a bounded function.
   - (ii) If $f \in \mathcal{R}^2(\Omega; \mathbb{C})$, then $gJ_\Omega f$ is in $\mathbf{L}^2$ exactly when $gf \in \mathcal{R}^2(\Omega; \mathbb{C})$. In that case $gJ_\Omega f = J_\Omega(gf)$.
   - (iii) If a real $C \ge 0$ satisfies $|h| \le C(1 + |g|)$, then $D(\mathsf{M}_g) \subseteq D(\mathsf{M}_h)$ and $\lVert hu \rVert^2 \le 2C^2(\lVert u \rVert^2 + \lVert gu \rVert^2)$ for $u \in D(\mathsf{M}_g)$. If $|h| \le C|g|$, then $\lVert hu \rVert \le C\lVert gu \rVert$.
   - (iv) If $g_1, \dots, g_q$ are integrable on every box and $|h|^2 = |g_1|^2 + \cdots + |g_q|^2$, then $hu$ is in $\mathbf{L}^2$ exactly when all of $g_1u, \dots, g_qu$ are. In that case $\lVert hu \rVert^2 = \sum_{j=1}^{q} \lVert g_ju \rVert^2$.
   - (v) If $gu$ is in $\mathbf{L}^2$, then $(hg)u$ is in $\mathbf{L}^2$ exactly when $h(gu)$ is, and then the two are equal.
   - (vi) $D(\mathsf{M}_g)$ is a subspace and $\mathsf{M}_g$ is linear on it. If $gu$ and $hu$ are in $\mathbf{L}^2$, then $(g + h)u = gu + hu$.
   - (vii) If $g = h$ outside a negligible set, then $\mathsf{M}_g = \mathsf{M}_h$. If $gu$ is in $\mathbf{L}^2$, so is $\overline{g}\,\overline{u}$, and $\overline{gu} = \overline{g}\,\overline{u}$.
   - (viii) Let $W \subseteq \Omega$ be open. If $gu$ is in $\mathbf{L}^2$, then $\operatorname{res}_W(gu) = g|_W\operatorname{res}_Wu$. If $z \in \mathbf{L}^2(W; \mathbb{C})$ and $g|_Wz$ is in $\mathbf{L}^2$, then $g\operatorname{ext}_\Omega z = \operatorname{ext}_\Omega(g|_Wz)$. The two identities include the statements that the right side of the first and the left side of the second are in $\mathbf{L}^2$.
   - (ix) Let $\Omega = \mathbb{R}^n$ and $T(x) = Ax + b$ with $A$ invertible. Then $gu$ is in $\mathbf{L}^2$ exactly when $(g \circ T)\,T^*u$ is, and then $T^*(gu) = (g \circ T)\,T^*u$. Here $T^*$ is the pullback of the entry on change of variables in $\mathbf{L}^2$, applied to real and imaginary parts. The same holds when $g$ is defined only outside a removable set $N$; then $g \circ T$ is defined outside $T^{-1}(N)$.
3. (**Closedness and adjoint**)
   - (i) $D(\mathsf{M}_g)$ contains every $J_\Omega\varphi$ with $\varphi \in C_c(\Omega; \mathbb{C})$ and is dense in $\mathbf{L}^2(\Omega; \mathbb{C})$.
   - (ii) If a sequence $(u_l)$ of $D(\mathsf{M}_g)$ converges to $u$ and $(gu_l)$ converges to $w$, then $u \in D(\mathsf{M}_g)$ and $gu = w$. $D(\mathsf{M}_g)$ is a Hilbert space with the inner product $\langle u, v \rangle + \langle gu, gv \rangle$, and $\{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega; \mathbb{C})\}$ is dense in it.
   - (iii) $D(\mathsf{M}_{\overline{g}}) = D(\mathsf{M}_g)$, and $\langle gu, v \rangle = \langle u, \overline{g}v \rangle$ for $u, v \in D(\mathsf{M}_g)$.
   - (iv) If $\langle gJ_\Omega\varphi, v \rangle = \langle J_\Omega\varphi, w \rangle$ for all $\varphi \in C_c^\infty(\Omega; \mathbb{C})$, then $v \in D(\mathsf{M}_g)$ and $\overline{g}v = w$.
4. (**Interpolation**) If the values of $g$ are nonnegative reals and $0 < \theta < 1$, then $g^\theta$ is integrable on every box (with $0^\theta = 0$), and for $u \in D(\mathsf{M}_g)$ the product $g^\theta u$ is in $\mathbf{L}^2$ and
   $$
   \lVert g^\theta u \rVert \le \lVert u \rVert^{1-\theta}\,\lVert gu \rVert^\theta.
   $$
5. (**Limits**) Let $g_1, g_2, \dots$ and $g_\infty$ be functions $\Omega \to \mathbb{C}$ integrable on every box, let a real $C \ge 0$ satisfy $|g_l| \le C(1 + |g|)$ for all $l$, and let $g_l$ converge to $g_\infty$ uniformly on each compact subset of $\Omega$. If $u \in D(\mathsf{M}_g)$, then $g_lu$ and $g_\infty u$ are in $\mathbf{L}^2$ and $g_lu$ converges to $g_\infty u$. The same holds when a real parameter $p$ tending to some $p_0$ replaces the index $l$.
6. (**Group and semigroup**) Let the values of $g$ be real.
   - (i) For real $t$, $U(t) = \mathsf{M}_{\exp(-itg)}$ is a surjective unitary operator, $U(s + t) = U(s)U(t)$, $U(0) = 1$, and for each $u$ the map sending $t$ to $U(t)u$ is continuous.
   - (ii) The following three are equivalent. (a) $u \in D(\mathsf{M}_g)$. (b) $\frac{1}{\eta}(U(\eta)u - u)$ converges as $\eta \to 0$. (c) The norm of $\frac{1}{\eta}(U(\eta)u - u)$ is bounded for $0 < |\eta| \le 1$. In that case the limit in (b) is $-igu$.
   - (iii) If $u \in D(\mathsf{M}_g)$, then for all $t$ we have $U(t)u \in D(\mathsf{M}_g)$ and $gU(t)u = U(t)gu$, and $\frac{1}{\eta}(U(t + \eta)u - U(t)u)$ converges to $-igU(t)u$ as $\eta \to 0$. This limit is continuous in $t$.
   - (iv) If moreover $g \ge 0$, then $S(t) = \mathsf{M}_{\exp(-tg)}$ for $t \ge 0$ satisfies $\lVert S(t)u \rVert \le \lVert u \rVert$, $S(s + t) = S(s)S(t)$, $S(0) = 1$, and the map sending $t$ to $S(t)u$ is continuous on $[0, \infty)$. (ii) and (iii) hold with $U$ replaced by $S$ and $-ig$ by $-g$, where $\eta$ is taken in $(0, 1]$, and $t$ and $t + \eta$ in $[0, \infty)$.
   - (v) If $g \ge 0$, $t > 0$ and $p > 0$, then for every $u \in \mathbf{L}^2(\Omega; \mathbb{C})$ the product $g^pS(t)u$ is in $\mathbf{L}^2$,
     $$
     \lVert g^pS(t)u \rVert \le \Bigl(\frac{p}{et}\Bigr)^p\lVert u \rVert,
     $$
     and $\frac{1}{\eta}(S(t + \eta)u - S(t)u)$ converges to $-gS(t)u$ as $\eta \to 0$.
7. (**Division**) Let $N$ be removable in $\Omega$ and let $g : \Omega - N \to \mathbb{C}$ be continuous and never $0$. If $gu = 0$, then $u = 0$. If $1/g$ is bounded on $\Omega - N$, the map sending $u$ to $gu$ is a bijection from $D(\mathsf{M}_g)$ to $\mathbf{L}^2(\Omega; \mathbb{C})$, and its inverse is $\mathsf{M}_{1/g}$.
:::

## 직관

$\mathbf{L}^2(\Omega; \mathbb{C})$의 원소는 함수가 아니라 완비화의 원소이므로 "점마다 $g(x)u(x)$"라고 쓸 수 없습니다. 유계 함수를 곱하는 작용소는 연속이라서 함수에서 정한 뒤 늘이면 되지만, 유계가 아닌 함수를 곱하는 사상은 연속이 아니어서 그 길이 막힙니다.

대신 곱을 시험함수 쪽으로 넘깁니다. $\varphi$가 콤팩트 집합 밖에서 $0$이면 $\overline{g}\varphi$는 좋은 함수이므로 $\langle u, J_\Omega(\overline{g}\varphi) \rangle$는 언제나 뜻이 있습니다. 이 값을 내적으로 내놓는 원소가 있으면 그것을 $gu$라 부릅니다. 약한 도함수를 정한 방법과 같습니다.

실제로 셈할 때에는 (1)이 편합니다. 안쪽 열린집합 $V_m$에서는 $g$가 유계이므로 곱이 이미 있고, 그 크기가 $m$과 함께 끝없이 커지지 않으면 전체의 곱이 있습니다. $J_\Omega f$라면 이것은 $\int_\Omega |gf|^2$이 유한한지를 보는 일입니다.

(6)은 상미분방정식 $y' = -isy$를 점 $x$마다 $s = g(x)$로 푼 것입니다. 해 $\exp(-its)$는 절댓값이 $1$이어서 $U(t)$는 모든 원소에서 정해집니다. 그러나 시각으로 미분하면 $g$가 곱해지므로, 미분가능한 것은 $u \in D(\mathsf{M}_g)$일 때뿐입니다. $\exp(-ts)$는 다릅니다. $t > 0$이면 $s$가 클 때 아주 작아서, $g$의 거듭제곱을 곱해도 유계입니다.

## 증명

:::idea
안쪽 열린집합에서는 $g$가 유계여서 모든 성질이 유계 함수를 곱하는 작용소의 것이다. (1)이 안쪽의 성질을 $\Omega$ 전체로 옮기는 다리이고, 나머지는 안쪽에서 확인한 등식과 부등식을 (1)로 옮긴다. 노름의 부등식은 함수에서는 점마다의 부등식을 적분한 것이고, 원소에서는 조밀성으로 얻는다.
:::

:::hint
$w_m = \operatorname{ext}_\Omega(\mathsf{M}_{g|_{V_m}}\operatorname{res}_{V_m}u)$로 두고 $k \le m$일 때 $\langle w_m, w_k \rangle$를 계산해 보라.
:::

:::hint
(3)의 힐베르트 공간은 $p = (1 + |g|^2)^{1/2}$을 곱하는 사상으로 $\mathbf{L}^2(\Omega; \mathbb{C})$와 맞대어 보라.
:::

:::hint
(4)에서는 $s, t > 0$일 때 $a^{2\theta} \le s^{1-\theta}t^\theta\bigl(\frac{1-\theta}{s} + \frac{\theta a^2}{t}\bigr)$을 쓰라.
:::

:::proof
복소수값 𝐋² 과 소볼레프 공간의 번호를 "복소 (7)", [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 번호를 "제한 (6)", 열린집합 위의 적분의 번호를 "적분 (2)"처럼 적는다. 제한의 번호들은 복소 (2)에 의해 복소수값 원소에서도 성립한다.

**준비 1 (콤팩트 집합 밖에서 $0$인 함수).** $K \subseteq \Omega$가 콤팩트이고 $V$가 $K \subseteq V \subseteq \Omega$인 열린집합이며, $\psi \in \mathcal{R}^2(\Omega; \mathbb{C})$가 $K$ 밖에서 $0$이라 하자. 제한 (6)에 의해 $J_\Omega\psi = \operatorname{ext}_\Omega J_V(\psi|_V)$이고, 제한 (2)의 (ii)에 의해 모든 $u$에서
$$
\langle u, J_\Omega\psi \rangle = \langle \operatorname{res}_Vu, J_V(\psi|_V) \rangle
$$
이다. 상자마다 적분가능하고 $K$ 밖에서 $0$인 함수는 적분 (2)의 (i)에 의해 유계이고 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (iii)에 의해 $\mathcal{R}^2(\Omega; \mathbb{C})$의 원소이다. $\varphi \in C_c(\Omega; \mathbb{C})$에 대한 $\overline{g}\varphi$가 그렇다.

**준비 2 (부등식).** $a_1, \dots, a_q$가 실수이고 $b_1, \dots, b_q : V \to \mathbb{C}$가 열린집합 $V$에서 유계이며 상자마다 적분가능하고, 무시할 수 있는 집합 밖에서 $\sum_j a_j|b_j|^2 \ge 0$이면, 모든 $z \in \mathbf{L}^2(V; \mathbb{C})$에서
$$
\sum_{j=1}^{q} a_j\lVert \mathsf{M}_{b_j}z \rVert^2 \ge 0
$$
이다. $z = J_Vf$이면 왼쪽은 $\int_V \sum_j a_j|b_j|^2|f|^2$이므로 적분 (6)의 (iv)에 의해 $0$ 이상이다. 왼쪽은 $z$에 대하여 연속이고 이런 $J_Vf$들은 조밀하다.

**준비 3 (열 $(V_m)$).** $V_m = B(0, m) \cap \Omega_{[1/m]}$으로 둔다. $\Omega_{[\varepsilon]}$은 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 것이다. 그 항목의 (1)에 의해 $V_m$은 열린집합이고 $V_m \subseteq V_{m+1}$이며 $\Omega$에 포함되는 콤팩트 집합은 어떤 $V_m$에 포함된다. $V_m$의 폐포의 점 $x$에서는 $\lVert x - y \rVert \le 1/m$인 $y \in V_m$이 있고 $x \in C(y, 1/m) \subseteq \Omega$이므로, 폐포는 $\Omega$에 포함되는 유계 닫힌집합이다. 곧 $V_m$은 안쪽 열린집합이다.

**유일성과 두 정의의 일치.** $J_\Omega\varphi$들이 조밀하므로(복소 (5)) $w$는 많아야 하나이다. $g$가 $\Omega$에서도 상자마다 적분가능할 때 두 정의가 같다는 것은 (2)의 (viii)을 $W = \Omega - N$에 쓴 것이다. $\operatorname{res}_{\Omega - N}$이 내적을 보존하는 전단사라는 것은 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (3)에서 온다.

**(1)의 (i).** (가)이면 (나)이다. (나)를 가정하고 $V$를 안쪽 열린집합이라 하자. $\psi \in C_c^\infty(V; \mathbb{C})$를 $0$으로 늘인 $\widetilde{\psi}$에 등식을 쓰면, 준비 1과 복소 (7)에 의해
$$
\begin{aligned}
&\langle \operatorname{res}_Vw, J_V\psi \rangle = \langle w, J_\Omega\widetilde{\psi} \rangle \\
&\quad = \langle u, J_\Omega(\overline{g}\widetilde{\psi}) \rangle \\
&\quad = \langle \operatorname{res}_Vu, \mathsf{M}_{\overline{g}|_V}J_V\psi \rangle \\
&\quad = \langle \mathsf{M}_{g|_V}\operatorname{res}_Vu, J_V\psi \rangle
\end{aligned}
$$
이다. 이런 $J_V\psi$는 조밀하므로(복소 (5)) (다)이다. (다)를 가정하고 $\varphi \in C_c(\Omega; \mathbb{C})$가 콤팩트 집합 $K$ 밖에서 $0$이라 하자. $K \subseteq V_m$인 $m$을 잡아 $V = V_m$에서 같은 계산을 거꾸로 하면 (가)의 등식이다.

**(1)의 (ii).** $g_m = g|_{V_m}$, $w_m = \operatorname{ext}_\Omega(\mathsf{M}_{g_m}\operatorname{res}_{V_m}u)$로 두자. $k \le m$이면 복소 (7)과 제한 (5), (2)에 의해
$$
\begin{gathered}
\operatorname{res}_{V_k}w_m = \mathsf{M}_{g_k}\operatorname{res}_{V_k}u = \operatorname{res}_{V_k}w_k, \\
\begin{aligned}
\langle w_m, w_k \rangle &= \langle \operatorname{res}_{V_k}w_m, \operatorname{res}_{V_k}w_k \rangle \\
&= \lVert w_k \rVert^2
\end{aligned}
\end{gathered}
$$
이다. 따라서 $\lVert w_m - w_k \rVert^2 = \lVert w_m \rVert^2 - \lVert w_k \rVert^2$이고 $\lVert w_m \rVert$은 단조증가한다.

$w = gu$가 있으면 (i)의 (다)에 의해 $w_m = \operatorname{ext}_\Omega\operatorname{res}_{V_m}w$이므로, 제한 (7)에 의해 $w_m$은 $w$로, $\lVert w_m \rVert$은 $\lVert w \rVert$로 수렴한다. 거꾸로 $\lVert w_m \rVert$이 유계이면 [[monotone-convergence-theorem|단조수렴정리]]에 의해 $\lVert w_m \rVert^2$이 수렴하고, 위의 식에 의해 $(w_m)$은 코시 수열이다. [[hilbert-space|힐베르트 공간]]의 (1)에 의해 그 극한 $w$가 있다. $V$가 안쪽 열린집합이면 그 폐포를 품는 $V_k$가 있고, $m \ge k$에서 $\operatorname{res}_{V_k}w_m = \mathsf{M}_{g_k}\operatorname{res}_{V_k}u$이므로 $\operatorname{res}_{V_k}w$도 이것과 같다. 이것을 $V$로 제한하면 (다)이다.

**(2)의 (i)–(vii).** (i)에서는 복소 (7)의 $\operatorname{res}_V\mathsf{M}_gu = \mathsf{M}_{g|_V}\operatorname{res}_Vu$가 (다)이다.

(ii) $\mathsf{M}_{g_m}\operatorname{res}_{V_m}J_\Omega f = J_{V_m}(gf|_{V_m})$이고 그 노름의 제곱은 $\int_{V_m} |gf|^2$이다. $\Omega$에 포함되는 콤팩트 집합은 어떤 $V_m$에 포함되고 $\int_{V_m} |gf|^2 \le \int_\Omega |gf|^2$이므로, 이 값들이 유계인 것은 정확히 $\int_\Omega |gf|^2 < \infty$, 곧 $gf \in \mathcal{R}^2(\Omega; \mathbb{C})$일 때이다(복소 (4)). 그때 $J_\Omega(gf)$는 (다)를 만족한다.

(iii) $|h|^2 \le C^2(1 + |g|)^2 \le 2C^2(1 + |g|^2)$이다. $V_m$에서 준비 2를 쓰면 $\lVert \mathsf{M}_{h|_{V_m}}\operatorname{res}_{V_m}u \rVert^2$은 $2C^2(\lVert \operatorname{res}_{V_m}u \rVert^2 + \lVert \mathsf{M}_{g_m}\operatorname{res}_{V_m}u \rVert^2)$ 이하이다. (1)의 (ii)를 쓰고 $m \to \infty$로 보낸다. $|h| \le C|g|$일 때도 같다. 이때에는 $|h| \le C(1 + |g|)$이기도 하므로 $hu$가 있다.

(iv) $V_m$에서 준비 2를 등식의 양쪽에 쓰면 $\lVert \mathsf{M}_{h|_{V_m}}\operatorname{res}_{V_m}u \rVert^2 = \sum_j \lVert \mathsf{M}_{g_j|_{V_m}}\operatorname{res}_{V_m}u \rVert^2$이다. 왼쪽이 유계인 것은 정확히 오른쪽의 모든 항이 유계일 때이다. (1)의 (ii)를 쓴다.

(v) 안쪽 열린집합 $V$에서 $\mathsf{M}_{hg|_V}\operatorname{res}_Vu = \mathsf{M}_{h|_V}\mathsf{M}_{g|_V}\operatorname{res}_Vu = \mathsf{M}_{h|_V}\operatorname{res}_V(gu)$이다. (1)의 (ii)에 의해 $(hg)u$가 있는 것과 $h(gu)$가 있는 것이 같고, (다)에 의해 둘은 같다.

(vi)은 (다)와 복소 (7)에서 온다. (vii)의 첫 문장에서는 $V$에서 $b = (g - h)|_V$에 준비 2를 $a_1 = -1$로 쓰면 $\mathsf{M}_b = 0$이다. 둘째 문장은 정의의 등식의 켤레를 취하고 $\varphi$ 대신 $\overline{\varphi}$를 넣은 것이다.

**(7).** $\Omega - N$을 $\Omega$로 바꾸어 $N = \emptyset$이라 해도 된다. $1/g$는 연속이므로 상자마다 적분가능하다. $gu = 0$이면 안쪽 열린집합 $V$에서 $\operatorname{res}_Vu = \mathsf{M}_{1/g|_V}\mathsf{M}_{g|_V}\operatorname{res}_Vu = 0$이고, 제한 (7)에 의해 $u = 0$이다. $1/g$가 유계라 하자. $w \in \mathbf{L}^2(\Omega; \mathbb{C})$이면 $w = (g \cdot \frac{1}{g})w$이므로 (2)의 (v)에 의해 $g(\mathsf{M}_{1/g}w)$가 $\mathbf{L}^2$에 있고 $w$와 같다. 따라서 $u$를 $gu$로 보내는 사상은 전사이고, 앞의 결과와 선형성에 의해 단사이며, 역은 $\mathsf{M}_{1/g}$이다.

이 증명은 $g$가 연속이라는 것을 $g$와 $1/g$가 상자마다 적분가능하다는 데에만 썼다.

**(3).** (i)은 (2)의 (ii)와 복소 (5)이다. (ii)의 첫 문장은 정의의 등식에서 $\varphi$를 고정하고 극한을 취한 것이다.

$p = (1 + |g|^2)^{1/2}$은 적분 (2)의 (v)에 의해 상자마다 적분가능하고 $1/p$도 그렇다. $p \ge 1$이다. (2)의 (iv)에 의해 $D(\mathsf{M}_p) = D(\mathsf{M}_g)$이고 $\lVert pu \rVert^2 = \lVert u \rVert^2 + \lVert gu \rVert^2$이다. (7)의 증명에 의해 $u$를 $pu$로 보내는 사상은 $D(\mathsf{M}_g)$에서 $\mathbf{L}^2(\Omega; \mathbb{C})$로 가는 전단사이고, (ii)의 내적이 정하는 노름을 보존한다. [[hilbert-space|힐베르트 공간]]의 (8)에 의해 $D(\mathsf{M}_g)$는 힐베르트 공간이다.

$v \in D(\mathsf{M}_g)$가 이 내적으로 모든 $J_\Omega\varphi$($\varphi \in C_c^\infty(\Omega; \mathbb{C})$)와 직교한다고 하자. 안쪽 열린집합 $V$와 $\psi \in C_c^\infty(V; \mathbb{C})$에서 $\varphi = \widetilde{\psi}$로 두면, 준비 1과 복소 (7)에 의해
$$
\begin{aligned}
0 &= \langle v, J_\Omega\widetilde{\psi} \rangle + \langle gv, J_\Omega(g\widetilde{\psi}) \rangle \\
&= \langle \mathsf{M}_{p^2|_V}\operatorname{res}_Vv, J_V\psi \rangle
\end{aligned}
$$
이다. 따라서 $\mathsf{M}_{p^2|_V}\operatorname{res}_Vv = 0$이고, 유계 함수 $p^{-2}$을 곱하면 $\operatorname{res}_Vv = 0$이다. $v = 0$이므로 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (5)에 의해 이런 $J_\Omega\varphi$들은 조밀하다.

(iii) $|\overline{g}| = |g|$이므로 (2)의 (iv)에 의해 정의역이 같다. $v \in D(\mathsf{M}_g)$를 고정하자. $u = J_\Omega\varphi$, $\varphi \in C_c^\infty(\Omega; \mathbb{C})$이면 $\overline{g}v$의 정의의 등식
$$
\langle \overline{g}v, J_\Omega\varphi \rangle = \langle v, J_\Omega(g\varphi) \rangle
$$
의 켤레가 $\langle u, \overline{g}v \rangle = \langle gu, v \rangle$이다. 두 쪽은 $D(\mathsf{M}_g)$의 노름으로 $u$에 대하여 연속이므로 (ii)의 조밀성에 의해 모든 $u \in D(\mathsf{M}_g)$에서 같다. (iv)는 가정의 켤레가 $\overline{g}$와 $v$에 대한 (1)의 (나)라는 말이다.

**(2)의 (viii)과 (ix).** $\varphi \in C_c(W; \mathbb{C})$를 $0$으로 늘인 $\widetilde{\varphi}$에 정의의 등식과 준비 1을 쓰면 $\langle \operatorname{res}_W(gu), J_W\varphi \rangle = \langle u, J_\Omega(\overline{g}\widetilde{\varphi}) \rangle = \langle \operatorname{res}_Wu, J_W(\overline{g}\varphi) \rangle$이므로 첫 식이다. 둘째 식에서 $\varphi \in C_c(\Omega; \mathbb{C})$라 하자. $\varphi|_W$와 $(\overline{g}\varphi)|_W$는 $\mathcal{R}^2(W; \mathbb{C})$의 원소이므로 (2)의 (ii)에 의해 $J_W(\varphi|_W) \in D(\mathsf{M}_{\overline{g}|_W})$이고, 제한 (2)의 (ii)와 (3)의 (iii)에 의해
$$
\begin{aligned}
&\langle \operatorname{ext}_\Omega(g|_Wz), J_\Omega\varphi \rangle \\
&\quad = \langle g|_Wz, J_W(\varphi|_W) \rangle \\
&\quad = \langle z, J_W((\overline{g}\varphi)|_W) \rangle \\
&\quad = \langle \operatorname{ext}_\Omega z, J_\Omega(\overline{g}\varphi) \rangle
\end{aligned}
$$
이다.

(ix) $g \circ T$는 상자마다 적분가능하다([[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (i)). $V$가 안쪽 열린집합이면 $T^{-1}(V)$도 그렇고, 모든 안쪽 열린집합이 이 꼴이다. $w = gu$이면 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (2)의 (iii)과 (iv)에 의해 $\operatorname{res}_{T^{-1}(V)}T^*w$는 $\mathsf{M}_{g|_V}\operatorname{res}_Vu$의 당김이고, 이것은 $(g \circ T)|_{T^{-1}(V)}$를 $\operatorname{res}_{T^{-1}(V)}T^*u$에 곱한 것이다. (1)의 (다)에 의해 $T^*w = (g \circ T)T^*u$이다. 거꾸로는 $T^{-1}$에 같은 것을 쓴다. $g$가 $N$ 밖에서만 정해졌으면 $T^{-1}(N)$도 뺄 수 있는 집합이고(같은 항목의 (2)의 (v)), $\mathbb{R}^n - N$의 안쪽 열린집합 $V$로 같은 계산을 하면 된다.

**(4).** 적분 (2)의 (v)에 의해 $g^\theta$는 상자마다 적분가능하다. $0 \le g^\theta \le 1 + g$이므로 (2)의 (iii)에 의해 $g^\theta u$가 있다. $s, t > 0$, $a > 0$이면 [[weighted-am-gm-inequality|가중 산술–기하 평균 부등식]]의 (1)을 $\frac{1}{s}$과 $\frac{a^2}{t}$에 써서
$$
a^{2\theta} \le s^{1-\theta}t^\theta\Bigl(\frac{1-\theta}{s} + \frac{\theta a^2}{t}\Bigr)
$$
을 얻고, $a = 0$에서도 이것은 참이다. $a = g(x)$로 두고 $V_m$에서 준비 2를 쓴 뒤 $m \to \infty$로 보내면
$$
\begin{aligned}
&\lVert g^\theta u \rVert^2 \\
&\quad \le s^{1-\theta}t^\theta \\
&\qquad \cdot \Bigl(\frac{(1-\theta)\lVert u \rVert^2}{s} + \frac{\theta\lVert gu \rVert^2}{t}\Bigr)
\end{aligned}
$$
이다. $u = 0$이면 (4)는 자명하다. $u \ne 0$이면 $s = \lVert u \rVert^2$으로 둔다. $gu \ne 0$이면 $t = \lVert gu \rVert^2$으로 두어 (4)를 얻는다. $gu = 0$이면 오른쪽은 $(1 - \theta)s^{1-\theta}t^\theta$이고 $t \to 0$일 때 $0$으로 가므로 $g^\theta u = 0$이다.

**(5).** $|g_\infty| \le C(1 + |g|)$이므로 (2)의 (iii)에 의해 모든 곱이 있다. $u_m = \operatorname{ext}_\Omega\operatorname{res}_{V_m}u$라 하자. (2)의 (viii)에 의해 $gu_m = \operatorname{ext}_\Omega\operatorname{res}_{V_m}(gu)$이므로, 제한 (7)에 의해
$$
\begin{aligned}
T_m &= \bigl(\lVert u - u_m \rVert^2 \\
&\qquad + \lVert g(u - u_m) \rVert^2\bigr)^{1/2}
\end{aligned}
$$
은 $0$으로 수렴한다. $|g_l - g_\infty| \le 2C(1 + |g|)$이므로 (2)의 (iii), (vi), (viii)에 의해
$$
\begin{aligned}
&\lVert g_lu - g_\infty u \rVert \\
&\quad \le 2\sqrt{2}\,C\,T_m + \lVert u \rVert\sup_{V_m}|g_l - g_\infty|
\end{aligned}
$$
이다. 먼저 $m$을 크게 잡아 첫 항을 작게 하고, 그 $m$에서 $l$을 크게 잡는다. $V_m$의 폐포가 콤팩트이므로 둘째 항도 작아진다. 실수 $p$일 때에도 같은 부등식을 쓴다.

**(6)의 (i)–(iii).** 실수 $y$에서 $\exp(-iy) - 1 = -i\int_0^y \exp(-i\sigma)\,d\sigma$이므로([[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분학의 기본정리]]의 (1)과 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)) [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (3), (4)에 의해 $|\exp(-iy) - 1| \le |y|$이다. 이것을 다시 적분하면
$$
\begin{aligned}
&|\exp(-iy) - 1 + iy| \\
&\quad = \Bigl|\int_0^y (\exp(-i\sigma) - 1)\,d\sigma\Bigr| \le \frac{y^2}{2}
\end{aligned}
$$
이다.

(i)에서 연속이 아닌 부분은 모두 복소 (7)이다. $|\exp(-itg) - \exp(-it_0g)| \le |t - t_0||g|$이고 $g$는 콤팩트 집합마다 유계이므로, (5)를 $g = 0$, $C = 1$로 쓰면 연속이다.

$\eta \ne 0$에 대하여 $q_\eta = \frac{1}{\eta}(\exp(-i\eta g) - 1)$로 두면 $\frac{1}{\eta}(U(\eta)u - u) = \mathsf{M}_{q_\eta}u$이고, $|q_\eta| \le |g|$이며, $|g| \le M$인 곳에서 $|q_\eta + ig| \le |\eta|M^2/2$이다. (가)이면 (5)에 의해 $\mathsf{M}_{q_\eta}u$는 $-igu$로 수렴한다. (나)이면 $0$에 가까운 $\eta$에서 노름이 유계이고, $|\eta|$가 어떤 양수 $\delta$ 이상이면 노름은 $2\lVert u \rVert/\delta$ 이하이므로 (다)이다. (다)에서 상계가 $B$이면, $V_m$에서 $q_\eta$가 $-ig$로 고르게 수렴하므로 $\lVert \mathsf{M}_{g_m}\operatorname{res}_{V_m}u \rVert \le B$이고 (1)의 (ii)에 의해 (가)이다.

(iii) $e_t = \exp(-itg)$는 유계이고 $gu$가 있으므로 (2)의 (v)에 의해 $e_t(gu) = (e_tg)u$이다. $e_tu$가 있고 $(ge_t)u$가 있으므로 같은 번호에 의해 $g(e_tu)$가 있고 그것과 같다. $\frac{1}{\eta}(U(t + \eta)u - U(t)u) = U(t)\mathsf{M}_{q_\eta}u$는 $-iU(t)gu$로 수렴하고, 이것은 (i)에 의해 $t$에 대하여 연속이다.

**(6)의 (iv), (v).** $s, \sigma \ge 0$이면 [[mean-value-theorem|평균값 정리]]에 의해 $|\exp(-s) - \exp(-\sigma)| \le |s - \sigma|$이므로, $S$의 연속과 (iii)의 등식은 (i), (iii)과 같이 얻는다. $t \ge 0$, $t + \eta \ge 0$, $\eta \ne 0$일 때
$$
r_\eta = \frac{1}{\eta}\bigl(\exp(-(t + \eta)g) - \exp(-tg)\bigr)
$$
이라 하자. $|r_\eta| \le g$이다. $0 \le g \le M$인 곳에서 $r_\eta + g\exp(-tg)$의 절댓값은, $\exp(-\eta g)$를 $0$의 둘레에서 두 번 적분해 적으면 $\frac{|\eta|M^2}{2}\exp(|\eta|M)$ 이하이다. $u \in D(\mathsf{M}_g)$이면 (5)에 의해 $\mathsf{M}_{r_\eta}u$는 $-gS(t)u$로 수렴한다. $t = 0$으로 두면 (나)와 (다)로 가는 길이고, (다)에서 (가)로는 (ii)와 같다.

(v) $p > 0$일 때 $s > 0$에서 $s^p\exp(-ts)$의 도함수는 $(p - ts)s^{p-1}\exp(-ts)$이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]에 의해 최댓값은 $s = p/t$에서의 $(p/(et))^p$이다. 따라서 $g^p\exp(-tg)$는 이 값 이하인 유계 함수이고 (2)의 (v)에 의해 첫 주장이 나온다. 특히 $p = 1$이면 $S(t/2)u \in D(\mathsf{M}_g)$이다. $|\eta| < t/2$에서 $S(t + \eta)u = S(t/2 + \eta)S(t/2)u$이므로 (iv)를 $S(t/2)u$와 시각 $t/2$에 쓰면 둘째 주장이 나온다.
:::

## 예시와 반례

:::example[가우스 함수에 1/‖x‖ 곱하기]
$n = 3$이고 $f(x) = \exp(-\pi\lVert x \rVert^2)$, $g(x) = 1/\lVert x \rVert$라 합시다. $g$는 $\mathbb{R}^3 - \{0\}$에서 연속입니다. 극좌표로 쓰면
$$
\begin{aligned}
&\int_{\mathbb{R}^3 - \{0\}} \frac{\exp(-2\pi\lVert x \rVert^2)}{\lVert x \rVert^2}\,dx \\
&\quad = 4\pi\int_0^\infty \exp(-2\pi r^2)\,dr \\
&\quad = \sqrt{2}\,\pi
\end{aligned}
$$
이므로 (2)의 (ii)에 의해 $gJf$는 $\mathbf{L}^2$에 있고 그 노름의 제곱은 $\sqrt{2}\,\pi$입니다. $r^2$이 $1/r^2$을 지웠습니다.
:::

:::example[같은 원소에 1/‖x‖² 을 곱하면]
앞의 $f$에 $h(x) = 1/\lVert x \rVert^2$을 곱하면 $\int |hf|^2 = 4\pi\int_0^\infty r^{-2}\exp(-2\pi r^2)\,dr = \infty$입니다. $hJf$는 $\mathbf{L}^2$에 없습니다. $h = g^2$이므로 (2)의 (v)에 의해 $gJf$는 $D(\mathsf{M}_g)$에 들지 않습니다.
:::

:::counterexample[곱이 𝐋² 에 없는 원소와 미분되지 않는 시각]
$n = 1$, $g(x) = x$이고 $f(x) = \dfrac{1}{1 + |x|}$이라 합시다. $\int |f|^2 = 2$이지만 $|x| \ge 1$에서 $|xf(x)| \ge \frac{1}{2}$이므로 $Jf \notin D(\mathsf{M}_g)$입니다. $U(t)Jf = J(\exp(-itx)f(x))$는 모든 $t$에서 정해지고 $t$에 대하여 연속이지만, (6)의 (ii)에 의해 $t = 0$에서 미분가능하지 않습니다.
:::

:::counterexample[(2)의 (v)에서 gu 가 없을 때]
앞의 $f$와 $g$에 $h(x) = \dfrac{1}{1 + x^2}$을 더해 봅시다. $hg$는 유계이므로 $(hg)Jf$는 $\mathbf{L}^2$에 있습니다. 그러나 $gJf$가 없으므로 $h(gJf)$는 쓸 수 없습니다. 곱의 순서를 바꾸려면 안쪽의 곱이 있는지를 먼저 보아야 합니다.
:::

## 확인 질문

:::check[g 가 실수값이고 u ∈ D(𝖬_g) 이면 ⟨gu, u⟩ 는 왜 실수인가?]
(3)의 (iii)에서 $v = u$로 두면 $\langle gu, u \rangle = \langle u, gu \rangle = \overline{\langle gu, u \rangle}$이기 때문입니다.
:::

:::check[(4)를 θ = 1/2 일 때 내적만으로 증명할 수 있는가?]
그렇습니다. $g^{1/2}u$와 $gu$가 있으므로 (2)의 (v)와 (3)의 (iii)에 의해 $\lVert g^{1/2}u \rVert^2 = \langle gu, u \rangle$이고, 코시–슈바르츠 부등식에 의해 이 값은 $\lVert gu \rVert\,\lVert u \rVert$ 이하입니다.
:::

:::check[g 가 유계가 아닐 때 𝖬_g 를 연속성으로 늘여 정할 수 없는 까닭은 무엇인가?]
$\lVert gJ\varphi \rVert \le C\lVert J\varphi \rVert$인 상수 $C$가 없을 수 있기 때문입니다. $g(x) = x$이고 $\varphi$를 $m$만큼 옮기면 $\lVert J\varphi \rVert$은 그대로인데 $\lVert gJ\varphi \rVert$은 $m$과 함께 커집니다.
:::
