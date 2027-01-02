---
title: 복소수값 𝐋² 과 소볼레프 공간
title_en: Complex L² and Sobolev Spaces
aliases: [실수 힐베르트 공간의 복소화, 복소수값 제곱적분가능 함수의 공간, 복소 소볼레프 공간, complexification of a real Hilbert space, complex Sobolev space]
kind: definition
field: functional-analysis
msc: ["46C05", "46E35"]
level: grad
summary: 실수 힐베르트 공간의 원소 둘을 실수부와 허수부로 묶어 복소 힐베르트 공간을 만든다. 작용소와 형식이 상수를 잃지 않고 옮겨진다는 것을 보이고, 이것으로 복소수값 함수가 주는 𝐋² 의 원소, 약한 도함수, 소볼레프 공간, 복소수값 함수를 곱하는 작용소를 정한다.
requires: [hilbert-space, normed-space, bounded-linear-operator, hilbert-space-adjoint, self-adjoint-operator, compact-operator, totally-bounded, orthonormal-basis-of-a-hilbert-space, separable-normed-space, cantor-complete-metric-space, completion-of-an-inner-product-space, extension-from-a-dense-subspace, lax-milgram-theorem, unitary-and-normal-operators, complex-inner-product-space, complex-valued-integrals-over-open-sets, integral-on-an-open-set, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, mollification-in-l2, weak-derivative, weak-derivatives-of-classical-functions, sobolev-space-h1, sobolev-space-h1-zero, local-approximation-in-h1, product-and-change-of-variables-in-h1, higher-sobolev-spaces-and-continuity, poincare-friedrichs-inequality]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 7, Application: ONB of eigenfunctions for the Laplacian with magnetic field (p.45)"
    checked: original
    note: "출처는 복소수값 함수의 공간 L²(Ω;ℂ) 와 H¹₀(Ω;ℂ), 그 내적 ∫u\\bar v, 둘째 자리에 켤레가 붙는 형식 하나를 적고, C₀^∞ 가 L² 에서 조밀하다는 것을 쓴다. 실수 힐베르트 공간의 원소 둘을 묶어 이 공간들을 만드는 순서와 (1)–(7)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
[[hilbert-space|힐베르트 공간]], [[normed-space|스칼라의 약속]], [[complex-inner-product-space|복소 내적]]의 뜻을 그대로 쓴다. 내적은 첫째 자리에 대하여 선형이다. $H$, $H'$, $H''$은 실수 위의 힐베르트 공간이고 $\{0\}$이어도 된다.

**복소화.** $H \times H$의 원소 $(v, w)$를 $v + iw$로 쓴다. 성분마다 더하고, 실수 $a$, $b$에 대하여
$$
\begin{aligned}
&(a + ib)(v + iw) \\
&\quad = (av - bw) + i(bv + aw), \\
&\langle v + iw, v' + iw' \rangle \\
&\quad = \langle v, v' \rangle + \langle w, w' \rangle \\
&\qquad + i\bigl(\langle w, v' \rangle - \langle v, w' \rangle\bigr)
\end{aligned}
$$
로 두어 얻는 것을 $H_{\mathbb{C}}$로 쓰고 $H$의 **복소화**(complexification)라 한다. $v \in H$를 $v + i0$과 같은 것으로 본다. $u = v + iw$에 대하여 $\operatorname{Re}u = v$, $\operatorname{Im}u = w$, $\overline{u} = v - iw$로 쓰고, $\operatorname{Im}u = 0$이면 $u$가 **실수인 원소**라 한다. $\overline{u}$는 켤레이고 평균이 아니다. 부분공간 $W \subseteq H$에 대하여 $W_{\mathbb{C}} = \{v + iw : v, w \in W\}$로 쓴다. $W$가 자신의 내적으로 힐베르트 공간이면 $W_{\mathbb{C}}$에는 그 내적의 복소화를 준다.

**작용소와 형식.** $T \in \mathscr{L}(H, H')$이면 $T_{\mathbb{C}}(v + iw) = Tv + iTw$로 둔다. 두 자리에서 각각 선형인 $a : H \times H \to \mathbb{R}$에 대하여
$$
\begin{aligned}
&a_{\mathbb{C}}(v + iw, v' + iw') \\
&\quad = a(v, v') + a(w, w') \\
&\qquad + i\bigl(a(w, v') - a(v, w')\bigr)
\end{aligned}
$$
로 둔다.

**열린집합 위의 공간.** $\Omega$는 $\mathbb{R}^n$의 열린집합이고 공집합이어도 된다. [[l2-space-of-an-open-set|공간 𝐋²(Ω)]], [[sobolev-space-h1|𝐇¹(Ω)]], [[sobolev-space-h1-zero|𝐇¹₀(Ω)]], [[higher-sobolev-spaces-and-continuity|𝐇ᵏ(Ω)]]의 복소화를 $\mathbf{L}^2(\Omega; \mathbb{C})$, $\mathbf{H}^1(\Omega; \mathbb{C})$, $\mathbf{H}^1_0(\Omega; \mathbb{C})$, $\mathbf{H}^k(\Omega; \mathbb{C})$로 쓴다. $\mathbf{L}^2(\Omega; \mathbb{C})^m$의 내적은 성분의 내적의 합이다. $V \subseteq \Omega$가 열린집합이면 [[restriction-and-zero-extension-in-l2|제한과 영 연장]]의 복소화도 $\operatorname{res}_V$, $\operatorname{ext}_\Omega$로 쓴다. $u = v + iw \in \mathbf{L}^2(\Omega; \mathbb{C})$에 대하여 [[weak-derivative|약한 도함수]] $\mathsf{D}_jv$와 $\mathsf{D}_jw$가 모두 있을 때 $\mathsf{D}_ju$가 있다고 하고 $\mathsf{D}_ju = \mathsf{D}_jv + i\mathsf{D}_jw$로 둔다.

**복소수값 함수.** $\mathcal{R}^2(\Omega; \mathbb{C})$는 $\operatorname{Re}f, \operatorname{Im}f \in \mathcal{R}^2(\Omega)$인 $f : \Omega \to \mathbb{C}$ 전체이고, $C_c(\Omega; \mathbb{C})$, $C_c^k(\Omega; \mathbb{C})$, $C_c^\infty(\Omega; \mathbb{C})$도 [[square-integrable-functions-on-an-open-set|실수값 함수의 공간]]에서 같은 방법으로 정한다. $J_\Omega f = J_\Omega(\operatorname{Re}f) + iJ_\Omega(\operatorname{Im}f)$로 둔다. 복소수값 함수의 적분, 편도함수, 상자마다 적분가능은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 것이다. [[multiplication-operators-on-l2-of-an-open-set|무시할 수 있는 집합]]의 뜻은 유계 함수를 곱하는 작용소의 것이다. $g : \Omega \to \mathbb{C}$가 유계이고 상자마다 적분가능하면 $u \in \mathbf{L}^2(\Omega; \mathbb{C})$에 대하여
$$
\begin{aligned}
\mathsf{M}_gu &= \mathsf{M}_{\operatorname{Re}g}\operatorname{Re}u - \mathsf{M}_{\operatorname{Im}g}\operatorname{Im}u \\
&\quad + i\bigl(\mathsf{M}_{\operatorname{Re}g}\operatorname{Im}u + \mathsf{M}_{\operatorname{Im}g}\operatorname{Re}u\bigr)
\end{aligned}
$$
로 둔다.

다음이 성립한다.

1. (복소화한 공간)
   - (i) $H_{\mathbb{C}}$는 복소수 위의 힐베르트 공간이고 $\lVert v + iw \rVert^2 = \lVert v \rVert^2 + \lVert w \rVert^2$이다. $v, w \in H$이면 $H_{\mathbb{C}}$에서의 내적은 $H$에서의 내적과 같다. 모든 $u, z \in H_{\mathbb{C}}$에서 $\langle \overline{u}, \overline{z} \rangle = \overline{\langle u, z \rangle}$이고 $\lVert \overline{u} \rVert = \lVert u \rVert$이다. $(u_m)$이 $u$로 수렴하는 것은 정확히 실수부와 허수부가 각각 $\operatorname{Re}u$와 $\operatorname{Im}u$로 수렴할 때이다.
   - (ii) $H$가 가분이면 $H_{\mathbb{C}}$도 가분이다. $H$의 정규직교 기저는 $H_{\mathbb{C}}$의 정규직교 기저이다.
   - (iii) $W$가 $H$의 부분공간이면 $W_{\mathbb{C}}$는 $H_{\mathbb{C}}$의 부분공간이고 그 폐포는 $\overline{W}$의 복소화이다. 특히 $W$가 조밀하면 $W_{\mathbb{C}}$도 조밀하고, $W$가 닫힌집합이면 $W_{\mathbb{C}}$도 닫힌집합이다.
2. (작용소) $T \in \mathscr{L}(H, H')$이고 $S \in \mathscr{L}(H', H'')$이라 하자.
   - (i) $T_{\mathbb{C}}$는 $H$에서 $T$와 같은 하나뿐인 복소 선형사상 $H_{\mathbb{C}} \to H'_{\mathbb{C}}$이다. $T_{\mathbb{C}}$는 유계이고 $\lVert T_{\mathbb{C}} \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}$이며 $\overline{T_{\mathbb{C}}u} = T_{\mathbb{C}}\overline{u}$이다.
   - (ii) $(ST)_{\mathbb{C}} = S_{\mathbb{C}}T_{\mathbb{C}}$이고 $(T^*)_{\mathbb{C}} = (T_{\mathbb{C}})^*$이다. 실수 $\alpha$와 $T' \in \mathscr{L}(H, H')$에 대하여 $(\alpha T + T')_{\mathbb{C}} = \alpha T_{\mathbb{C}} + T'_{\mathbb{C}}$이다. $H = H'$이고 $T$가 자기수반이면 $T_{\mathbb{C}}$도 자기수반이다.
   - (iii) $T_{\mathbb{C}}$의 핵과 상은 $T$의 핵과 상의 복소화이다. 따라서 $T$가 단사이면, 전사이면 $T_{\mathbb{C}}$도 그렇고, $T$가 유계인 역을 가지면 $(T^{-1})_{\mathbb{C}}$는 $T_{\mathbb{C}}$의 역이다. $T$가 내적을 보존하면 $T_{\mathbb{C}}$도 그렇다.
   - (iv) $T$가 [[compact-operator|콤팩트 작용소]]이면 $T_{\mathbb{C}}$도 그렇다.
3. (형식) $a : H \times H \to \mathbb{R}$가 두 자리에서 각각 선형이라 하자.
   - (i) $a_{\mathbb{C}}$는 $H$의 원소에서 $a$와 같은 하나뿐인 [[lax-milgram-theorem|반쌍선형 형식]]이고, $a_{\mathbb{C}}(\overline{u}, \overline{z}) = \overline{a_{\mathbb{C}}(u, z)}$이다. $u = v + iw$이면
     $$
     \begin{aligned}
     &\operatorname{Re}a_{\mathbb{C}}(u, u) \\
     &\quad = a(v, v) + a(w, w), \\
     &\operatorname{Im}a_{\mathbb{C}}(u, u) \\
     &\quad = a(w, v) - a(v, w)
     \end{aligned}
     $$
     이다.
   - (ii) $a$가 상수 $C$로 유계이면 $a_{\mathbb{C}}$도 같은 상수 $C$로 유계이다.
   - (iii) $\iota \in \mathscr{L}(H, H')$이고 $c$, $\lambda$가 실수라 하자. 모든 $v \in H$에서 $a(v, v) \ge c\lVert v \rVert^2 - \lambda\lVert \iota v \rVert^2$이면 모든 $u \in H_{\mathbb{C}}$에서
     $$
     \begin{aligned}
     &\operatorname{Re}a_{\mathbb{C}}(u, u) \\
     &\quad \ge c\lVert u \rVert^2 - \lambda\lVert \iota_{\mathbb{C}}u \rVert^2
     \end{aligned}
     $$
     이다. 특히 $c > 0$이고 $\lambda = 0$이면 $a_{\mathbb{C}}$는 상수 $c$로 강압적이다.
   - (iv) 모든 $v, w \in H$에서 $a(v, w) = a(w, v)$이면 $a_{\mathbb{C}}(z, u) = \overline{a_{\mathbb{C}}(u, z)}$이고 $a_{\mathbb{C}}(u, u)$는 실수이다.
4. (함수가 주는 원소)
   - (i) $f : \Omega \to \mathbb{C}$가 $\mathcal{R}^2(\Omega; \mathbb{C})$의 원소인 것은 정확히 $f$가 상자마다 적분가능하고 $\int_\Omega |f|^2 < \infty$일 때이다. $J_\Omega$는 $\mathcal{R}^2(\Omega; \mathbb{C})$에서 복소 선형이고, $f, g \in \mathcal{R}^2(\Omega; \mathbb{C})$이면 $f\overline{g}$는 절대적분가능하며
     $$
     \begin{gathered}
     \langle J_\Omega f, J_\Omega g \rangle = \int_\Omega f\,\overline{g}, \\
     \lVert J_\Omega f \rVert^2 = \int_\Omega |f|^2, \\
     \overline{J_\Omega f} = J_\Omega\overline{f}
     \end{gathered}
     $$
     이다.
   - (ii) $f, g \in \mathcal{R}^2(\Omega; \mathbb{C})$라 하자. 무시할 수 있는 집합 밖에서 $f = g$이면 $J_\Omega f = J_\Omega g$이다. 거꾸로 $J_\Omega f = J_\Omega g$이면 $f$와 $g$가 모두 연속인 모든 점에서 $f(x) = g(x)$이다.
   - (iii) $N$이 $\Omega$에서 [[integral-on-an-open-set|뺄 수 있는 집합]]이면 $f \in \mathcal{R}^2(\Omega - N; \mathbb{C})$가 주는 원소 $J_\Omega f$를 실수부와 허수부로 정하고, (i)의 식은 $\int_\Omega$를 $\int_{\Omega - N}$으로 바꾸어 성립한다.
   - (iv) $V \subseteq \Omega$가 열린집합이고 $f \in \mathcal{R}^2(\Omega; \mathbb{C})$이면 $\operatorname{res}_V(J_\Omega f) = J_V(f|_V)$이다.
5. (완비화와 시험함수)
   - (i) $(\mathbf{L}^2(\Omega; \mathbb{C}), J_\Omega)$는 내적 $\int_\Omega f\,\overline{g}$를 준 $C_c(\Omega; \mathbb{C})$의 [[completion-of-an-inner-product-space|완비화]]이다.
   - (ii) $\{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega; \mathbb{C})\}$는 $\mathbf{L}^2(\Omega; \mathbb{C})$에서도, $\mathbf{H}^1_0(\Omega; \mathbb{C})$에서도 조밀하다. $\Omega = \mathbb{R}^n$이면 $\mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$에서도 조밀하고, $\mathbf{H}^1_0(\mathbb{R}^n; \mathbb{C}) = \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$이다.
   - (iii) $u \in \mathbf{L}^2(\Omega; \mathbb{C})$가 실수값인 모든 $\varphi \in C_c^\infty(\Omega)$에서 $\langle u, J_\Omega\varphi \rangle = 0$을 만족하면 $u = 0$이다.
6. (약한 도함수)
   - (i) $u, w \in \mathbf{L}^2(\Omega; \mathbb{C})$에 대하여 $w = \mathsf{D}_ju$인 것은 정확히 실수값인 모든 $\varphi \in C_c^\infty(\Omega)$에서
     $$
     \langle u, J_\Omega(\partial_j\varphi) \rangle = -\langle w, J_\Omega\varphi \rangle
     $$
     일 때이다. 그때 이 식은 모든 $\varphi \in C_c^1(\Omega; \mathbb{C})$에서 성립한다.
   - (ii) $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$이고 $z \in \mathbf{H}^1(\Omega; \mathbb{C})$이면 $\langle \mathsf{D}_ju, z \rangle = -\langle u, \mathsf{D}_jz \rangle$이다.
   - (iii) $\mathbf{H}^1(\Omega; \mathbb{C})$는 모든 $j$에서 $\mathsf{D}_ju$가 있는 $u \in \mathbf{L}^2(\Omega; \mathbb{C})$ 전체이고
     $$
     \begin{aligned}
     &\langle u, z \rangle_{\mathbf{H}^1} \\
     &\quad = \langle u, z \rangle \\
     &\qquad + \sum_{j=1}^{n}\langle \mathsf{D}_ju, \mathsf{D}_jz \rangle, \\
     &\lVert u \rVert_{\mathbf{H}^1}^2 = \lVert u \rVert^2 + \sum_{j=1}^{n}\lVert \mathsf{D}_ju \rVert^2
     \end{aligned}
     $$
     이다. 마지막 합을 $\lVert \mathsf{D}u \rVert^2$으로 쓴다.
   - (iv) $f : \Omega \to \mathbb{C}$가 연속미분가능하고 $f, \partial_jf \in \mathcal{R}^2(\Omega; \mathbb{C})$이면 $\mathsf{D}_j(J_\Omega f) = J_\Omega(\partial_jf)$이다.
7. (유계 함수를 곱하기) $g, h : \Omega \to \mathbb{C}$가 유계이고 상자마다 적분가능하다고 하자.
   - (i) $\mathsf{M}_g$는 모든 $f \in \mathcal{R}^2(\Omega; \mathbb{C})$에서 $\mathsf{M}_g(J_\Omega f) = J_\Omega(gf)$인 하나뿐인 연속 사상 $\mathbf{L}^2(\Omega; \mathbb{C}) \to \mathbf{L}^2(\Omega; \mathbb{C})$이고 복소 선형이다. 실수 $\beta \ge 0$이 무시할 수 있는 집합 밖에서 $|g| \le \beta$를 만족하면 $\lVert \mathsf{M}_gu \rVert \le \beta\lVert u \rVert$이다. $g$가 실수값이면 $\mathsf{M}_g$는 실수의 $\mathsf{M}_g$의 복소화이다.
   - (ii) 복소수 $\alpha$에 대하여
     $$
     \begin{gathered}
     \mathsf{M}_{\alpha g + h} = \alpha\mathsf{M}_g + \mathsf{M}_h, \\
     \mathsf{M}_g\mathsf{M}_h = \mathsf{M}_{gh}, \\
     (\mathsf{M}_g)^* = \mathsf{M}_{\overline{g}}, \\
     \overline{\mathsf{M}_gu} = \mathsf{M}_{\overline{g}}\overline{u}
     \end{gathered}
     $$
     이다. 무시할 수 있는 집합 밖에서 $g = h$이면 $\mathsf{M}_g = \mathsf{M}_h$이고, 무시할 수 있는 집합 밖에서 $|g| = 1$이면 $\mathsf{M}_g$는 전사인 [[unitary-and-normal-operators|유니터리 사상]]이며 그 역은 $\mathsf{M}_{\overline{g}}$이다. $N$이 $\Omega$에서 뺄 수 있는 집합이고 $g_0 : \Omega - N \to \mathbb{C}$가 유계이며 상자마다 적분가능하면, $N$에서 $0$으로 늘인 함수를 곱하는 작용소를 $\mathsf{M}_{g_0}$으로 쓴다. $f \in \mathcal{R}^2(\Omega - N; \mathbb{C})$이면 $\mathsf{M}_{g_0}(J_\Omega f) = J_\Omega(g_0f)$이다.
   - (iii) $V \subseteq \Omega$가 열린집합이면 $\operatorname{res}_V(\mathsf{M}_gu) = \mathsf{M}_{g|_V}(\operatorname{res}_Vu)$이고, $w \in \mathbf{L}^2(V; \mathbb{C})$이면 $\mathsf{M}_g(\operatorname{ext}_\Omega w) = \operatorname{ext}_\Omega(\mathsf{M}_{g|_V}w)$이다.
   - (iv) $g$가 연속미분가능하고 $g$와 $\partial_jg$가 유계이며 $\mathsf{D}_ju$가 있으면
     $$
     \begin{aligned}
     &\mathsf{D}_j(\mathsf{M}_gu) \\
     &\quad = \mathsf{M}_g(\mathsf{D}_ju) + \mathsf{M}_{\partial_jg}u
     \end{aligned}
     $$
     이다. $g$와 모든 편도함수가 유계이면 $\mathsf{M}_g$는 $\mathbf{H}^1(\Omega; \mathbb{C})$를 자신으로, $\mathbf{H}^1_0(\Omega; \mathbb{C})$를 자신으로 보내는 유계 작용소이다.
   - (v) $(g_l)$이 상자마다 적분가능한 함수 $\Omega \to \mathbb{C}$의 열이고 모든 $l$에서 $|g_l| \le \beta$이며, $\Omega$에 포함되는 모든 콤팩트 집합 위에서 $g$로 고르게 수렴하면, 모든 $u \in \mathbf{L}^2(\Omega; \mathbb{C})$에서 $(\mathsf{M}_{g_l}u)$는 $\mathsf{M}_gu$로 수렴한다.
:::

:::english
We use [[hilbert-space|Hilbert spaces]], the [[normed-space|scalar convention]] and [[complex-inner-product-space|complex inner products]] as defined there. Inner products are linear in the first slot. $H$, $H'$, $H''$ are real Hilbert spaces and may be $\{0\}$.

**Complexification.** Write an element $(v, w)$ of $H \times H$ as $v + iw$. With componentwise addition and, for real $a$, $b$,
$$
\begin{aligned}
&(a + ib)(v + iw) \\
&\quad = (av - bw) + i(bv + aw), \\
&\langle v + iw, v' + iw' \rangle \\
&\quad = \langle v, v' \rangle + \langle w, w' \rangle \\
&\qquad + i\bigl(\langle w, v' \rangle - \langle v, w' \rangle\bigr),
\end{aligned}
$$
the resulting space is denoted $H_{\mathbb{C}}$ and called the **complexification** of $H$. We identify $v \in H$ with $v + i0$. For $u = v + iw$ write $\operatorname{Re}u = v$, $\operatorname{Im}u = w$, $\overline{u} = v - iw$; if $\operatorname{Im}u = 0$ then $u$ is called a **real element**. Here $\overline{u}$ is a conjugate, not a mean value. For a subspace $W \subseteq H$ write $W_{\mathbb{C}} = \{v + iw : v, w \in W\}$. If $W$ is a Hilbert space with an inner product of its own, $W_{\mathbb{C}}$ carries the complexification of that inner product.

**Operators and forms.** For $T \in \mathscr{L}(H, H')$ put $T_{\mathbb{C}}(v + iw) = Tv + iTw$. For $a : H \times H \to \mathbb{R}$ linear in each slot put
$$
\begin{aligned}
&a_{\mathbb{C}}(v + iw, v' + iw') \\
&\quad = a(v, v') + a(w, w') \\
&\qquad + i\bigl(a(w, v') - a(v, w')\bigr).
\end{aligned}
$$

**Spaces over an open set.** $\Omega$ is an open subset of $\mathbb{R}^n$, possibly empty. The complexifications of $\mathbf{L}^2(\Omega)$, $\mathbf{H}^1(\Omega)$, $\mathbf{H}^1_0(\Omega)$, $\mathbf{H}^k(\Omega)$ are denoted $\mathbf{L}^2(\Omega; \mathbb{C})$, $\mathbf{H}^1(\Omega; \mathbb{C})$, $\mathbf{H}^1_0(\Omega; \mathbb{C})$, $\mathbf{H}^k(\Omega; \mathbb{C})$. The inner product of $\mathbf{L}^2(\Omega; \mathbb{C})^m$ is the sum of the inner products of the components. For $V \subseteq \Omega$ open, the complexifications of restriction and zero extension are again written $\operatorname{res}_V$, $\operatorname{ext}_\Omega$. For $u = v + iw \in \mathbf{L}^2(\Omega; \mathbb{C})$ we say that $\mathsf{D}_ju$ exists when both weak derivatives $\mathsf{D}_jv$ and $\mathsf{D}_jw$ exist, and put $\mathsf{D}_ju = \mathsf{D}_jv + i\mathsf{D}_jw$.

**Complex-valued functions.** $\mathcal{R}^2(\Omega; \mathbb{C})$ is the set of $f : \Omega \to \mathbb{C}$ with $\operatorname{Re}f, \operatorname{Im}f \in \mathcal{R}^2(\Omega)$; $C_c(\Omega; \mathbb{C})$, $C_c^k(\Omega; \mathbb{C})$, $C_c^\infty(\Omega; \mathbb{C})$ are defined from the spaces of real-valued functions in the same way. Put $J_\Omega f = J_\Omega(\operatorname{Re}f) + iJ_\Omega(\operatorname{Im}f)$. Integrals, partial derivatives and integrability on every box for complex-valued functions are those of the item on complex-valued integrals over open sets. Negligible sets are those of the item on multiplication by bounded functions. If $g : \Omega \to \mathbb{C}$ is bounded and integrable on every box, put for $u \in \mathbf{L}^2(\Omega; \mathbb{C})$
$$
\begin{aligned}
\mathsf{M}_gu &= \mathsf{M}_{\operatorname{Re}g}\operatorname{Re}u - \mathsf{M}_{\operatorname{Im}g}\operatorname{Im}u \\
&\quad + i\bigl(\mathsf{M}_{\operatorname{Re}g}\operatorname{Im}u + \mathsf{M}_{\operatorname{Im}g}\operatorname{Re}u\bigr).
\end{aligned}
$$

The following hold.

1. (The complexified space)
   - (i) $H_{\mathbb{C}}$ is a complex Hilbert space and $\lVert v + iw \rVert^2 = \lVert v \rVert^2 + \lVert w \rVert^2$. For $v, w \in H$ the inner product in $H_{\mathbb{C}}$ equals the one in $H$. For all $u, z \in H_{\mathbb{C}}$, $\langle \overline{u}, \overline{z} \rangle = \overline{\langle u, z \rangle}$ and $\lVert \overline{u} \rVert = \lVert u \rVert$. $(u_m)$ converges to $u$ exactly when the real and imaginary parts converge to $\operatorname{Re}u$ and $\operatorname{Im}u$.
   - (ii) If $H$ is separable, so is $H_{\mathbb{C}}$. An orthonormal basis of $H$ is an orthonormal basis of $H_{\mathbb{C}}$.
   - (iii) If $W$ is a subspace of $H$, then $W_{\mathbb{C}}$ is a subspace of $H_{\mathbb{C}}$ and its closure is the complexification of $\overline{W}$. In particular $W_{\mathbb{C}}$ is dense if $W$ is dense and closed if $W$ is closed.
2. (Operators) Let $T \in \mathscr{L}(H, H')$ and $S \in \mathscr{L}(H', H'')$.
   - (i) $T_{\mathbb{C}}$ is the only complex-linear map $H_{\mathbb{C}} \to H'_{\mathbb{C}}$ that agrees with $T$ on $H$. It is bounded, $\lVert T_{\mathbb{C}} \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}$, and $\overline{T_{\mathbb{C}}u} = T_{\mathbb{C}}\overline{u}$.
   - (ii) $(ST)_{\mathbb{C}} = S_{\mathbb{C}}T_{\mathbb{C}}$ and $(T^*)_{\mathbb{C}} = (T_{\mathbb{C}})^*$. For real $\alpha$ and $T' \in \mathscr{L}(H, H')$, $(\alpha T + T')_{\mathbb{C}} = \alpha T_{\mathbb{C}} + T'_{\mathbb{C}}$. If $H = H'$ and $T$ is self-adjoint, so is $T_{\mathbb{C}}$.
   - (iii) The kernel and range of $T_{\mathbb{C}}$ are the complexifications of those of $T$. Hence if $T$ is injective, or surjective, so is $T_{\mathbb{C}}$, and if $T$ has a bounded inverse then $(T^{-1})_{\mathbb{C}}$ is the inverse of $T_{\mathbb{C}}$. If $T$ preserves inner products, so does $T_{\mathbb{C}}$.
   - (iv) If $T$ is a compact operator, so is $T_{\mathbb{C}}$.
3. (Forms) Let $a : H \times H \to \mathbb{R}$ be linear in each slot.
   - (i) $a_{\mathbb{C}}$ is the only sesquilinear form that agrees with $a$ on elements of $H$, and $a_{\mathbb{C}}(\overline{u}, \overline{z}) = \overline{a_{\mathbb{C}}(u, z)}$. For $u = v + iw$,
     $$
     \begin{aligned}
     &\operatorname{Re}a_{\mathbb{C}}(u, u) \\
     &\quad = a(v, v) + a(w, w), \\
     &\operatorname{Im}a_{\mathbb{C}}(u, u) \\
     &\quad = a(w, v) - a(v, w).
     \end{aligned}
     $$
   - (ii) If $a$ is bounded with constant $C$, so is $a_{\mathbb{C}}$, with the same constant $C$.
   - (iii) Let $\iota \in \mathscr{L}(H, H')$ and let $c$, $\lambda$ be real. If $a(v, v) \ge c\lVert v \rVert^2 - \lambda\lVert \iota v \rVert^2$ for all $v \in H$, then for all $u \in H_{\mathbb{C}}$
     $$
     \begin{aligned}
     &\operatorname{Re}a_{\mathbb{C}}(u, u) \\
     &\quad \ge c\lVert u \rVert^2 - \lambda\lVert \iota_{\mathbb{C}}u \rVert^2.
     \end{aligned}
     $$
     In particular, if $c > 0$ and $\lambda = 0$, then $a_{\mathbb{C}}$ is coercive with constant $c$.
   - (iv) If $a(v, w) = a(w, v)$ for all $v, w \in H$, then $a_{\mathbb{C}}(z, u) = \overline{a_{\mathbb{C}}(u, z)}$ and $a_{\mathbb{C}}(u, u)$ is real.
4. (Elements given by functions)
   - (i) $f : \Omega \to \mathbb{C}$ belongs to $\mathcal{R}^2(\Omega; \mathbb{C})$ exactly when $f$ is integrable on every box and $\int_\Omega |f|^2 < \infty$. $J_\Omega$ is complex-linear on $\mathcal{R}^2(\Omega; \mathbb{C})$, and for $f, g \in \mathcal{R}^2(\Omega; \mathbb{C})$ the function $f\overline{g}$ is absolutely integrable with
     $$
     \begin{gathered}
     \langle J_\Omega f, J_\Omega g \rangle = \int_\Omega f\,\overline{g}, \\
     \lVert J_\Omega f \rVert^2 = \int_\Omega |f|^2, \\
     \overline{J_\Omega f} = J_\Omega\overline{f}.
     \end{gathered}
     $$
   - (ii) Let $f, g \in \mathcal{R}^2(\Omega; \mathbb{C})$. If $f = g$ off a negligible set, then $J_\Omega f = J_\Omega g$. Conversely, if $J_\Omega f = J_\Omega g$, then $f(x) = g(x)$ at every point where both are continuous.
   - (iii) If $N$ is removable in $\Omega$, the element $J_\Omega f$ given by $f \in \mathcal{R}^2(\Omega - N; \mathbb{C})$ is defined through real and imaginary parts, and the formulas in (i) hold with $\int_\Omega$ replaced by $\int_{\Omega - N}$.
   - (iv) If $V \subseteq \Omega$ is open and $f \in \mathcal{R}^2(\Omega; \mathbb{C})$, then $\operatorname{res}_V(J_\Omega f) = J_V(f|_V)$.
5. (Completion and test functions)
   - (i) $(\mathbf{L}^2(\Omega; \mathbb{C}), J_\Omega)$ is a completion of $C_c(\Omega; \mathbb{C})$ with the inner product $\int_\Omega f\,\overline{g}$.
   - (ii) $\{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega; \mathbb{C})\}$ is dense in $\mathbf{L}^2(\Omega; \mathbb{C})$ and in $\mathbf{H}^1_0(\Omega; \mathbb{C})$. For $\Omega = \mathbb{R}^n$ it is dense in $\mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$ as well, and $\mathbf{H}^1_0(\mathbb{R}^n; \mathbb{C}) = \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$.
   - (iii) If $u \in \mathbf{L}^2(\Omega; \mathbb{C})$ satisfies $\langle u, J_\Omega\varphi \rangle = 0$ for all real-valued $\varphi \in C_c^\infty(\Omega)$, then $u = 0$.
6. (Weak derivatives)
   - (i) For $u, w \in \mathbf{L}^2(\Omega; \mathbb{C})$, $w = \mathsf{D}_ju$ exactly when for all real-valued $\varphi \in C_c^\infty(\Omega)$
     $$
     \langle u, J_\Omega(\partial_j\varphi) \rangle = -\langle w, J_\Omega\varphi \rangle.
     $$
     The identity then holds for all $\varphi \in C_c^1(\Omega; \mathbb{C})$.
   - (ii) If $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$ and $z \in \mathbf{H}^1(\Omega; \mathbb{C})$, then $\langle \mathsf{D}_ju, z \rangle = -\langle u, \mathsf{D}_jz \rangle$.
   - (iii) $\mathbf{H}^1(\Omega; \mathbb{C})$ is the set of all $u \in \mathbf{L}^2(\Omega; \mathbb{C})$ for which every $\mathsf{D}_ju$ exists, and
     $$
     \begin{aligned}
     &\langle u, z \rangle_{\mathbf{H}^1} \\
     &\quad = \langle u, z \rangle \\
     &\qquad + \sum_{j=1}^{n}\langle \mathsf{D}_ju, \mathsf{D}_jz \rangle, \\
     &\lVert u \rVert_{\mathbf{H}^1}^2 = \lVert u \rVert^2 + \sum_{j=1}^{n}\lVert \mathsf{D}_ju \rVert^2.
     \end{aligned}
     $$
     The last sum is written $\lVert \mathsf{D}u \rVert^2$.
   - (iv) If $f : \Omega \to \mathbb{C}$ is continuously differentiable and $f, \partial_jf \in \mathcal{R}^2(\Omega; \mathbb{C})$, then $\mathsf{D}_j(J_\Omega f) = J_\Omega(\partial_jf)$.
7. (Multiplication by bounded functions) Let $g, h : \Omega \to \mathbb{C}$ be bounded and integrable on every box.
   - (i) $\mathsf{M}_g$ is the only continuous map $\mathbf{L}^2(\Omega; \mathbb{C}) \to \mathbf{L}^2(\Omega; \mathbb{C})$ with $\mathsf{M}_g(J_\Omega f) = J_\Omega(gf)$ for all $f \in \mathcal{R}^2(\Omega; \mathbb{C})$, and it is complex-linear. If a real $\beta \ge 0$ satisfies $|g| \le \beta$ off a negligible set, then $\lVert \mathsf{M}_gu \rVert \le \beta\lVert u \rVert$. If $g$ is real-valued, $\mathsf{M}_g$ is the complexification of the real $\mathsf{M}_g$.
   - (ii) For complex $\alpha$,
     $$
     \begin{gathered}
     \mathsf{M}_{\alpha g + h} = \alpha\mathsf{M}_g + \mathsf{M}_h, \\
     \mathsf{M}_g\mathsf{M}_h = \mathsf{M}_{gh}, \\
     (\mathsf{M}_g)^* = \mathsf{M}_{\overline{g}}, \\
     \overline{\mathsf{M}_gu} = \mathsf{M}_{\overline{g}}\overline{u}.
     \end{gathered}
     $$
     If $g = h$ off a negligible set then $\mathsf{M}_g = \mathsf{M}_h$, and if $|g| = 1$ off a negligible set then $\mathsf{M}_g$ is a surjective unitary map with inverse $\mathsf{M}_{\overline{g}}$. If $N$ is removable in $\Omega$ and $g_0 : \Omega - N \to \mathbb{C}$ is bounded and integrable on every box, $\mathsf{M}_{g_0}$ denotes multiplication by the extension of $g_0$ by $0$ on $N$. For $f \in \mathcal{R}^2(\Omega - N; \mathbb{C})$, $\mathsf{M}_{g_0}(J_\Omega f) = J_\Omega(g_0f)$.
   - (iii) If $V \subseteq \Omega$ is open, then $\operatorname{res}_V(\mathsf{M}_gu) = \mathsf{M}_{g|_V}(\operatorname{res}_Vu)$, and $\mathsf{M}_g(\operatorname{ext}_\Omega w) = \operatorname{ext}_\Omega(\mathsf{M}_{g|_V}w)$ for $w \in \mathbf{L}^2(V; \mathbb{C})$.
   - (iv) If $g$ is continuously differentiable, $g$ and $\partial_jg$ are bounded and $\mathsf{D}_ju$ exists, then
     $$
     \begin{aligned}
     &\mathsf{D}_j(\mathsf{M}_gu) \\
     &\quad = \mathsf{M}_g(\mathsf{D}_ju) + \mathsf{M}_{\partial_jg}u
     \end{aligned}
     $$
     If $g$ and all its partial derivatives are bounded, $\mathsf{M}_g$ is a bounded operator of $\mathbf{H}^1(\Omega; \mathbb{C})$ into itself and of $\mathbf{H}^1_0(\Omega; \mathbb{C})$ into itself.
   - (v) If $(g_l)$ is a sequence of functions $\Omega \to \mathbb{C}$ integrable on every box with $|g_l| \le \beta$ for all $l$, converging to $g$ uniformly on every compact subset of $\Omega$, then $(\mathsf{M}_{g_l}u)$ converges to $\mathsf{M}_gu$ for every $u \in \mathbf{L}^2(\Omega; \mathbb{C})$.
:::

## 직관

슈뢰딩거 방정식의 해는 복소수값이고, 소리의 파동도 시각의 인자를 $e^{-i\omega t}$로 묶으면 복소수값 함수로 남습니다. 그런데 이 사이트의 $\mathbf{L}^2(\Omega)$와 $\mathbf{H}^1(\Omega)$는 실수 위의 공간입니다. 처음부터 다시 만들 수도 있지만 그럴 필요가 없습니다. 복소수가 실수 둘의 쌍이듯이 복소수값 원소는 실수 원소 둘의 쌍입니다. 실수의 공간에서 증명한 것을 실수부와 허수부에 한 번씩 쓰면 대부분이 그대로 넘어옵니다.

조심할 곳은 상수입니다. 실수부와 허수부를 따로 어림해 더하면 상수가 커지기 쉽습니다. 길이가 $\lVert v \rVert^2 + \lVert w \rVert^2$의 제곱근이라서 작용소의 노름은 그대로 남고, 형식은 원소에 절댓값이 $1$인 복소수를 곱해 값을 $0$ 이상인 실수로 돌려놓고 어림하면 상수가 그대로입니다. 복소수값 함수를 곱하는 작용소에서는 함수가 주는 원소에서 적분으로 직접 재고 조밀한 부분에서 전체로 넘어갑니다.

또 하나는 켤레의 자리입니다. 내적도 형식도 둘째 자리에서 켤레가 붙습니다. 그래서 둘째 자리에 있는 복소수값 계수 $g$를 첫째 자리로 옮기면 $\overline{g}$가 됩니다. 시험함수는 실수값만 써도 충분합니다. 실수값 시험함수와의 내적이 실수부와 허수부를 따로 보여 주기 때문입니다.

## 증명

:::idea
덧셈과 내적의 조건은 펼쳐서 확인합니다. 완비와 가분은 $H_{\mathbb{C}}$의 거리가 $H \times H$의 최대 거리와 상수배로 견주어진다는 것에서 나옵니다. 작용소와 형식의 상수는 노름의 식과 회전으로 지키고, 열린집합 위의 진술은 실수의 정리를 실수부와 허수부에 쓴 뒤 $\mathsf{M}_g$의 어림만 조밀한 부분집합에서 다시 합니다.
:::

:::hint
$\max\{\lVert v \rVert, \lVert w \rVert\}$와 $(\lVert v \rVert^2 + \lVert w \rVert^2)^{1/2}$을 견주어 보세요. 칸토어 완비는 이런 비교로 옮겨집니다.
:::

:::hint
$a_{\mathbb{C}}(u, z)$가 $0$ 이상인 실수이면 그 값은 $a(v, v') + a(w, w')$뿐입니다. $u$에 어떤 복소수를 곱하면 이 경우가 됩니까?
:::

:::hint
$\lVert \mathsf{M}_gu \rVert$를 정의의 네 항으로 어림하면 상수가 커집니다. $f \in C_c(\Omega; \mathbb{C})$에서 $\int_\Omega |gf|^2$을 바로 어림하고 (5)의 조밀성을 쓰세요.
:::

:::proof
**(1)** 복소수의 곱셈의 식 $(av - bw) + i(bv + aw)$는 복소수의 곱과 같은 꼴이므로 벡터공간의 조건은 펼쳐서 확인된다. $i(w + i0) = 0 + iw$이므로 $v + iw$는 $v$와 $i$배 한 $w$의 합이고, 쓰는 법이 서로 맞는다. 복소 내적의 조건을 본다. 첫째 자리에서 더하기와 실수배를 지키는 것은 정의의 식에서 보인다. $i(v + iw) = -w + iv$를 넣으면
$$
\begin{aligned}
&\langle i(v + iw), v' + iw' \rangle \\
&\quad = -\langle w, v' \rangle + \langle v, w' \rangle \\
&\qquad + i\bigl(\langle v, v' \rangle + \langle w, w' \rangle\bigr)
\end{aligned}
$$
이고 이것은 $\langle v + iw, v' + iw' \rangle$의 $i$배이다. 따라서 첫째 자리에 대하여 복소 선형이다. 두 자리를 바꾸면 실수부는 그대로이고 허수부의 부호가 바뀌므로 켤레대칭이다. $\langle v + iw, v + iw \rangle = \lVert v \rVert^2 + \lVert w \rVert^2$은 $0$ 이상이고 $v = w = 0$일 때만 $0$이다. 허수부가 $0$인 원소에서는 앞의 내적이 나온다. $w$와 $w'$의 부호를 함께 바꾸면 실수부는 그대로이고 허수부의 부호가 바뀌므로 $\langle \overline{u}, \overline{z} \rangle = \overline{\langle u, z \rangle}$이고, $z = u$로 두면 $\lVert \overline{u} \rVert = \lVert u \rVert$이다.

$m = \max\{\lVert v \rVert, \lVert w \rVert\}$이면
$$
m \le \lVert v + iw \rVert \le \sqrt2\,m
$$
이다. 따라서 최대 거리를 준 $H \times H$에서 $H_{\mathbb{C}}$로의 항등함수와 그 역은 립시츠 사상이다. $H$가 칸토어 완비이므로 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (9)에 의해 $H \times H$가 칸토어 완비이고, 같은 항목의 (8)에 의해 $H_{\mathbb{C}}$도 칸토어 완비이다. 곧 $H_{\mathbb{C}}$는 힐베르트 공간이다. 수렴에 관한 말도 이 부등식에서 나온다.

(ii) $H$가 가분이면 [[separable-normed-space|가분 노름공간]]의 (6)에 의해 $H \times H$가 가분이고, 항등함수가 연속인 전사이므로 같은 항목의 (3)의 (i)에 의해 $H_{\mathbb{C}}$가 가분이다. $E$가 $H$의 정규직교 기저이면 내적이 $H$에서와 같으므로 $E$는 $H_{\mathbb{C}}$의 정규직교 집합이다. $v + iw$가 모든 $e \in E$에서 $0 = \langle v + iw, e \rangle = \langle v, e \rangle + i\langle w, e \rangle$이면 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (1)의 (b)에 의해 $v = w = 0$이다. 같은 판정에 의해 $E$는 $H_{\mathbb{C}}$의 정규직교 기저이다.

(iii) $W_{\mathbb{C}}$가 더하기와 복소수배에 닫혀 있는 것은 정의의 식에서 나온다. $v + iw$가 $W_{\mathbb{C}}$의 폐포의 원소이면, 양수 $\varepsilon$마다 $\lVert (v + iw) - (v_0 + iw_0) \rVert < \varepsilon$인 $v_0, w_0 \in W$가 있고 $\lVert v - v_0 \rVert < \varepsilon$, $\lVert w - w_0 \rVert < \varepsilon$이므로 $v, w \in \overline{W}$이다. 거꾸로 $v, w \in \overline{W}$이면 $\lVert v - v_0 \rVert < \varepsilon$, $\lVert w - w_0 \rVert < \varepsilon$인 $v_0, w_0 \in W$가 있고 $\lVert (v + iw) - (v_0 + iw_0) \rVert < \sqrt2\,\varepsilon$이다. 나머지는 $\overline{W} = H$인 경우와 $\overline{W} = W$인 경우이다.

**(2)** (i) 더하기를 지키는 것과 $T_{\mathbb{C}}(i(v + iw)) = -Tw + iTv = iT_{\mathbb{C}}(v + iw)$에서 $T_{\mathbb{C}}$는 복소 선형이다. $H$에서 $T$와 같은 복소 선형사상은 $v + iw$를 $Tv + iTw$로 보낼 수밖에 없다. (1)에 의해
$$
\begin{aligned}
&\lVert T_{\mathbb{C}}(v + iw) \rVert^2 \\
&\quad = \lVert Tv \rVert^2 + \lVert Tw \rVert^2 \\
&\quad \le \lVert T \rVert_{\mathrm{op}}^2\bigl(\lVert v \rVert^2 + \lVert w \rVert^2\bigr)
\end{aligned}
$$
이므로 $\lVert T_{\mathbb{C}} \rVert_{\mathrm{op}} \le \lVert T \rVert_{\mathrm{op}}$이고, $H$의 원소에서 보면 거꾸로의 부등식이 나온다. $T_{\mathbb{C}}(v - iw) = Tv - iTw$가 켤레에 관한 식이다.

(ii) $S_{\mathbb{C}}T_{\mathbb{C}}$와 $\alpha T_{\mathbb{C}} + T'_{\mathbb{C}}$는 복소 선형이고 $H$에서 각각 $ST$, $\alpha T + T'$과 같으므로 (i)의 유일성에서 앞의 두 식이 나온다. $u = v + iw$이고 $z = v' + iw'$이면
$$
\begin{aligned}
\langle T_{\mathbb{C}}u, z \rangle &= \langle Tv, v' \rangle + \langle Tw, w' \rangle \\
&\quad + i\bigl(\langle Tw, v' \rangle - \langle Tv, w' \rangle\bigr)
\end{aligned}
$$
이고, 각 항에서 $T$를 $T^*$로 옮기면 $\langle u, (T^*)_{\mathbb{C}}z \rangle$이다. [[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]]의 (1)의 유일성에 의해 $(T^*)_{\mathbb{C}} = (T_{\mathbb{C}})^*$이다. $T^* = T$이면 $(T_{\mathbb{C}})^* = T_{\mathbb{C}}$이고, 이것이 [[self-adjoint-operator|자기수반작용소]]의 뜻이다.

(iii) $Tv + iTw = 0$인 것은 정확히 $Tv = Tw = 0$일 때이고, $T_{\mathbb{C}}$의 값 전체는 $\{Tv + iTw : v, w \in H\}$이다. 이것이 핵과 상의 식이다. 역에 관한 말은 (ii)를 $T^{-1}T$와 $TT^{-1}$에 쓴 것이다. $T$가 내적을 보존하면 위의 $\langle T_{\mathbb{C}}u, T_{\mathbb{C}}z \rangle$의 네 항이 모두 보존된다.

(iv) $T$가 콤팩트이고 $\varepsilon > 0$이라 하자. 콤팩트 작용소의 (1)의 (c)에 의해 $H$의 닫힌 단위 공의 유한 부분집합 $G$가 있어, $\lVert v \rVert \le 1$이면 $\lVert Tv - Tg \rVert < \varepsilon$인 $g \in G$가 있다. $\lVert v + iw \rVert \le 1$이면 $\lVert v \rVert \le 1$이고 $\lVert w \rVert \le 1$이므로 $\lVert T_{\mathbb{C}}(v + iw) - (Tg + iTg') \rVert < \sqrt2\,\varepsilon$인 $g, g' \in G$가 있다. $\varepsilon$은 아무 양수이므로 $T_{\mathbb{C}}$가 닫힌 단위 공을 보낸 상은 유한 개의 점에서 아무리 작은 거리 안에 있고, [[totally-bounded|완전유계]]이다. 콤팩트 작용소의 (1)의 (b)에 의해 $T_{\mathbb{C}}$는 콤팩트이다.

**(3)** (i) 각 자리에서 더하기와 실수배를 지키는 것은 식에서 보인다. $u = v + iw$를 $iu = -w + iv$로 바꾸면 값은
$$
\begin{aligned}
&-a(w, v') + a(v, w') \\
&\quad + i\bigl(a(v, v') + a(w, w')\bigr)
\end{aligned}
$$
이고 이것은 $a_{\mathbb{C}}(u, z)$의 $i$배이다. $z = v' + iw'$을 $iz = -w' + iv'$으로 바꾸면 값은
$$
\begin{aligned}
&-a(v, w') + a(w, v') \\
&\quad - i\bigl(a(w, w') + a(v, v')\bigr)
\end{aligned}
$$
이고 이것은 $a_{\mathbb{C}}(u, z)$의 $-i$배이다. 따라서 $a_{\mathbb{C}}$는 반쌍선형 형식이다. $H$의 원소에서 $a$와 같은 반쌍선형 형식은 두 자리를 펼치면 정의의 식이 될 수밖에 없다. $w$와 $w'$의 부호를 함께 바꾸면 켤레에 관한 식이, $v' = v$, $w' = w$로 두면 나머지 두 식이 나온다.

(ii) $u, z \in H_{\mathbb{C}}$라 하자. $\omega a_{\mathbb{C}}(u, z) = |a_{\mathbb{C}}(u, z)|$이고 $|\omega| = 1$인 복소수 $\omega$가 있다. $\omega u = v_1 + iw_1$, $z = v' + iw'$이라 하면 $a_{\mathbb{C}}(\omega u, z)$는 $0$ 이상인 실수이므로 실수부와 같고
$$
\begin{aligned}
&|a_{\mathbb{C}}(u, z)| \\
&\quad = a(v_1, v') + a(w_1, w') \\
&\quad \le C\bigl(\lVert v_1 \rVert\lVert v' \rVert + \lVert w_1 \rVert\lVert w' \rVert\bigr) \\
&\quad \le C\lVert \omega u \rVert\lVert z \rVert = C\lVert u \rVert\lVert z \rVert
\end{aligned}
$$
이다. 마지막 부등식은 실수의 쌍에 쓴 코시–슈바르츠 부등식이다.

(iii) (i)의 실수부의 식에 가정을 $v$와 $w$에 한 번씩 쓰고 $\lVert u \rVert^2 = \lVert v \rVert^2 + \lVert w \rVert^2$, $\lVert \iota_{\mathbb{C}}u \rVert^2 = \lVert \iota v \rVert^2 + \lVert \iota w \rVert^2$을 넣는다. $\lambda = 0$이면 $c\lVert u \rVert^2 \le \operatorname{Re}a_{\mathbb{C}}(u, u) \le |a_{\mathbb{C}}(u, u)|$이다. (iv) $a$가 대칭이면 $u$와 $z$를 바꿀 때 실수부는 그대로이고 허수부의 부호가 바뀐다.

**(4)** (i) $f$가 상자마다 적분가능한 것은 정의에 의해 실수부와 허수부가 그럴 때이고, 그때 $|f|^2 = (\operatorname{Re}f)^2 + (\operatorname{Im}f)^2$이다. [[integral-on-an-open-set|열린집합 위의 적분]]의 (4)의 (i)에 의해 $\int_\Omega |f|^2$은 두 제곱의 적분의 합이므로, 유한한 것은 정확히 둘이 모두 유한할 때이다. $J_\Omega$가 더하기와 실수배를 지키는 것은 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (1)이고, $J_\Omega(if) = -J_\Omega(\operatorname{Im}f) + iJ_\Omega(\operatorname{Re}f) = iJ_\Omega f$이다. $f\overline{g}$의 실수부와 허수부는 $\mathcal{R}^2(\Omega)$의 원소 둘의 곱의 합과 차이므로 절대적분가능하고, 정의의 내적에 그 항목의 (1)을 쓰면
$$
\begin{aligned}
&\langle J_\Omega f, J_\Omega g \rangle \\
&= \int_\Omega \bigl(\operatorname{Re}f\operatorname{Re}g + \operatorname{Im}f\operatorname{Im}g\bigr) \\
&\quad + i\int_\Omega \bigl(\operatorname{Im}f\operatorname{Re}g - \operatorname{Re}f\operatorname{Im}g\bigr) \\
&= \int_\Omega f\,\overline{g}
\end{aligned}
$$
이다. (ii) 실수부와 허수부에 같은 항목의 (2)의 (ii)와 (iii)을 쓴다. (iii) 같은 항목의 (3)의 (i)을 실수부와 허수부에 쓰고 위의 계산을 되풀이한다. (iv) 제한과 영 연장의 (1)을 실수부와 허수부에 쓴 것이다.

**(5)** (i) $f \in C_c(\Omega; \mathbb{C})$이고 $\int_\Omega |f|^2 = 0$이면 (4)의 (ii)에 의해 $f = 0$이므로 $\int_\Omega f\overline{g}$는 $C_c(\Omega; \mathbb{C})$ 위의 복소 내적이고, (4)의 (i)에 의해 $J_\Omega$는 이 내적을 보존하는 복소 선형사상이다. 상은 $J_\Omega(C_c(\Omega))$의 복소화이고 $J_\Omega(C_c(\Omega))$는 $\mathbf{L}^2(\Omega)$에서 조밀하므로 (1)의 (iii)에 의해 조밀하다. (1)의 (i)과 함께 완비화의 두 조건이 모두 성립한다.

(ii) $W = \{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega)\}$라 하자. 문제의 집합은 $W_{\mathbb{C}}$이다. $W$는 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (5)에 의해 $\mathbf{L}^2(\Omega)$에서, 정의에 의해 $\mathbf{H}^1_0(\Omega)$에서, [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (2)의 (ii)에 의해 $\mathbf{H}^1(\mathbb{R}^n)$에서 조밀하다. 공간마다 (1)의 (iii)을 쓴다. 마지막 식은 $\mathbf{H}^1_0(\mathbb{R}^n)$이 $W$의 $\mathbf{H}^1(\mathbb{R}^n)$에서의 폐포이므로 전체와 같다는 것이다.

(iii) $0 = \langle u, J_\Omega\varphi \rangle = \langle \operatorname{Re}u, J_\Omega\varphi \rangle + i\langle \operatorname{Im}u, J_\Omega\varphi \rangle$이므로 실수부와 허수부는 $W$의 모든 원소와 직교한다. $W$가 조밀하므로 둘 다 $0$이다.

**(6)** (i) $\varphi$가 실수값이면 문제의 식의 실수부와 허수부는 $\operatorname{Re}u$, $\operatorname{Re}w$의 식과 $\operatorname{Im}u$, $\operatorname{Im}w$의 식이다. 약한 도함수의 (2)에 의해 이것이 모든 $\varphi \in C_c^\infty(\Omega)$에서 성립하는 것은 정확히 $\operatorname{Re}w = \mathsf{D}_j\operatorname{Re}u$이고 $\operatorname{Im}w = \mathsf{D}_j\operatorname{Im}u$일 때이다. 그때 식은 실수값인 모든 $\varphi \in C_c^1(\Omega)$에서 성립한다. $\varphi = \varphi_1 + i\varphi_2$이면 양쪽이 둘째 자리에 대하여 켤레선형이므로 $\varphi_1$의 식에 $\varphi_2$의 식의 $-i$배를 더한다.

(ii) 공간 𝐇¹₀(Ω)의 (5)가 실수의 경우이다. 두 쪽은 $u$에 대하여 선형이고 $z$에 대하여 켤레선형이므로 실수부와 허수부로 펼치면 나온다. (iii) 정의에 의해 $\mathsf{D}_j$가 있다는 것은 실수부와 허수부에서 있다는 것이다. 내적의 식은 $\mathbf{H}^1(\Omega)$의 내적을 복소화의 식에 넣고 항을 모은 것이고, $z = u$가 노름의 식이다. (iv) [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)을 실수부와 허수부에 쓴다.

**(7)** $g = p + iq$로 쓴다. $p$와 $q$는 실수값이고 유계이며 상자마다 적분가능하다. 정의의 식은
$$
\mathsf{M}_g = (\mathsf{M}_p)_{\mathbb{C}} + i(\mathsf{M}_q)_{\mathbb{C}}
$$
라는 것이다. 따라서 $\mathsf{M}_g$는 복소 선형인 유계 작용소이고, $q = 0$이면 $\mathsf{M}_p$의 복소화이다.

(i) $f \in \mathcal{R}^2(\Omega; \mathbb{C})$이면 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (1)에 의해 $\mathsf{M}_g(J_\Omega f)$의 실수부는 $J_\Omega(p\operatorname{Re}f - q\operatorname{Im}f)$, 허수부는 $J_\Omega(p\operatorname{Im}f + q\operatorname{Re}f)$이고, 이것은 $J_\Omega(gf)$이다. (5)의 (i)에 의해 이런 원소 전체는 조밀하므로 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (1)에 의해 이런 연속 사상은 하나뿐이다. 무시할 수 있는 집합 $E$ 밖에서 $|g| \le \beta$라 하자. $f \in C_c(\Omega; \mathbb{C})$이면 $E$ 밖에서 $|gf|^2 \le \beta^2|f|^2$이므로 열린집합 위의 적분의 (6)의 (iv)에 의해
$$
\begin{aligned}
\lVert \mathsf{M}_gJ_\Omega f \rVert^2 &= \int_\Omega |gf|^2 \\
&\le \beta^2\int_\Omega |f|^2 = \beta^2\lVert J_\Omega f \rVert^2
\end{aligned}
$$
이다. 양쪽은 원소의 연속함수이므로 조밀성에 의해 모든 $u$에서 $\lVert \mathsf{M}_gu \rVert \le \beta\lVert u \rVert$이다.

(ii) 처음 두 식의 양쪽은 연속 사상이고, $J_\Omega f$($f \in C_c(\Omega; \mathbb{C})$)에서 (i)과 (4)의 선형성에 의해 각각 $J_\Omega(\alpha gf + hf)$, $J_\Omega(ghf)$로 같다. 둘째 식에서는 $hf \in \mathcal{R}^2(\Omega; \mathbb{C})$라는 것을 쓴다. $\mathsf{M}_p$와 $\mathsf{M}_q$는 자기수반이므로 (2)의 (ii)와 수반작용소의 (2)에 의해
$$
(\mathsf{M}_g)^* = (\mathsf{M}_p)_{\mathbb{C}} - i(\mathsf{M}_q)_{\mathbb{C}} = \mathsf{M}_{\overline{g}}
$$
이다. (2)의 (i)에 의해 $\overline{\mathsf{M}_gu} = (\mathsf{M}_p)_{\mathbb{C}}\overline{u} - i(\mathsf{M}_q)_{\mathbb{C}}\overline{u}$이고 이것은 $\mathsf{M}_{\overline{g}}\overline{u}$이다. 무시할 수 있는 집합 밖에서 $g = h$이면 (i)을 $g - h$와 $\beta = 0$에 쓴다. 무시할 수 있는 집합 밖에서 $|g| = 1$이면 그 밖에서 $g\overline{g} = 1$이므로 $\mathsf{M}_g\mathsf{M}_{\overline{g}}$와 $\mathsf{M}_{\overline{g}}\mathsf{M}_g$는 항등사상이다. $\mathsf{M}_{\overline{g}} = (\mathsf{M}_g)^*$이므로 $\mathsf{M}_g$는 내적을 보존하고 전단사이다. $0$으로 늘인 $g_0$이 유계이고 상자마다 적분가능한 것과 $\mathsf{M}_{g_0}(J_\Omega f) = J_\Omega(g_0f)$는 유계 함수를 곱하는 작용소의 (2)의 (ii)를 실수부와 허수부에 쓴 것이다.

(iii) 실수의 경우는 유계 함수를 곱하는 작용소의 (4)의 (i)이다. $\mathsf{M}_g = (\mathsf{M}_p)_{\mathbb{C}} + i(\mathsf{M}_q)_{\mathbb{C}}$에 (2)의 (ii)를 쓰면 된다.

(iv) $\mathsf{D}_j$는 있는 원소들 위에서 실수부와 허수부의 식으로 정했으므로 복소 선형이다. [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (1)을 $\eta = p, q$와 $\operatorname{Re}u$, $\operatorname{Im}u$에 쓰고 모으면 식이 나온다. 모든 편도함수가 유계이면 $\mathsf{M}_gu$의 $\mathbf{H}^1$의 노름은 (i)에 의해 $\lVert u \rVert_{\mathbf{H}^1}$의 상수배 이하이다. 실수의 $\mathsf{M}_p$와 $\mathsf{M}_q$가 $\mathbf{H}^1_0(\Omega)$를 자신으로 보내는 것은 공간 𝐇¹₀(Ω)의 (3)의 (i)이므로 $\mathsf{M}_g$도 $\mathbf{H}^1_0(\Omega; \mathbb{C})$를 자신으로 보낸다.

(v) $\operatorname{Re}g_l$과 $\operatorname{Im}g_l$은 절댓값이 $\beta$ 이하이고 콤팩트 집합마다 $p$와 $q$로 고르게 수렴한다. 유계 함수를 곱하는 작용소의 (6)을 $\operatorname{Re}u$와 $\operatorname{Im}u$에 쓴다.
:::

## 예시와 반례

:::example[진동하는 함수 하나]
$\Omega = (0, 1)$이고 $f(x) = e^{2\pi ix}$이면 $|f| = 1$이므로 $\lVert J_\Omega f \rVert = 1$입니다. 실수부 $\cos(2\pi x)$와 허수부 $\sin(2\pi x)$가 주는 원소의 노름의 제곱은 각각 $\frac12$이고 합이 $1$입니다. (6)의 (iv)에 의해 $\mathsf{D}_1(J_\Omega f) = 2\pi i\,J_\Omega f$이고 $\lVert \mathsf{D}_1(J_\Omega f) \rVert = 2\pi$입니다. (7)에 의해 $\mathsf{M}_f$는 전사인 유니터리 사상이고 역은 $e^{-2\pi ix}$를 곱하는 것입니다.
:::

:::example[정의의 식으로 바로 어림하면 상수가 커진다]
$g = (1 + i)/\sqrt2$인 상수함수의 실수부와 허수부는 모두 $1/\sqrt2$입니다. $\mathsf{M}_g = (\mathsf{M}_p)_{\mathbb{C}} + i(\mathsf{M}_q)_{\mathbb{C}}$에서 삼각부등식만 쓰면 $\lVert \mathsf{M}_gu \rVert \le \sqrt2\lVert u \rVert$를 얻습니다. (7)의 (i)은 $|g| = 1$을 보고 $\lVert \mathsf{M}_gu \rVert \le \lVert u \rVert$를 주며, 실제로는 등호가 성립합니다.
:::

:::example[흡수가 있는 형식]
$k$와 $\varepsilon$이 양수이고 $\gamma = k^2 + i\varepsilon$이라 합시다. $\mathbf{H}^1_0(\Omega; \mathbb{C})$의 모든 $z$에서
$$
\begin{aligned}
&\sum_{j=1}^{n}\langle \mathsf{D}_jz, \mathsf{D}_ju \rangle - \langle z, \gamma u \rangle \\
&\quad = \langle z, J_\Omega f \rangle
\end{aligned}
$$
인 $u$를 찾는 것은 $-\Delta u - \gamma u = f$를 약하게 읽은 것입니다. 해를 둘째 자리에 두었고, 첫째 자리로 옮기면 $\langle z, \gamma u \rangle = \langle \overline{\gamma}z, u \rangle$입니다. $z = u$로 두면 왼쪽은
$$
\lVert \mathsf{D}u \rVert^2 - k^2\lVert u \rVert^2 + i\varepsilon\lVert u \rVert^2
$$
입니다. $f = 0$이면 허수부에서 $u = 0$이므로 해는 많아야 하나입니다. $\gamma$가 실수이면 이 논증은 아무것도 주지 않습니다.
:::

:::counterexample[대칭이 아닌 실수의 형식]
$\Omega = (0, 1)$이고 $v, v' \in \mathbf{H}^1_0(\Omega)$에서 $a(v, v') = \langle \mathsf{D}_1v, v' \rangle$이라 합시다. (6)의 (ii)에 의해 $a(v, v) = -a(v, v)$이므로 $a(v, v) = 0$입니다. $\sin(\pi x)$가 주는 원소는 [[poincare-friedrichs-inequality|푸앵카레–프리드리히스 부등식]]의 (4)에 의해 $\mathbf{H}^1_0(\Omega)$에 들고, 여기에 $2\cos(\pi x)$를 곱한 $\sin(2\pi x)$의 것도 공간 𝐇¹₀(Ω)의 (3)에 의해 듭니다. 둘을 차례로 $v$, $w$로 잡고 $u = v + iw$로 두면 $a(v, w) = -a(w, v)$이고
$$
\begin{aligned}
&a_{\mathbb{C}}(u, u) = 2i\,a(w, v) \\
&\quad = 4\pi i\int_0^1 \cos(2\pi x)\sin(\pi x)\,dx \\
&\quad = -\tfrac{8}{3}i
\end{aligned}
$$
입니다. 실수의 원소에서 $a(v, v) = 0$이어도 $a_{\mathbb{C}}(u, u)$는 $0$이 아닐 수 있고, 대칭이 아니면 실수가 아닐 수 있습니다.
:::

:::counterexample[복소화가 아닌 작용소]
$H \ne \{0\}$일 때 $u$를 $iu$로 보내는 사상은 $H_{\mathbb{C}}$ 위의 복소 선형인 유계 작용소이지만 어떤 $T \in \mathscr{L}(H)$의 복소화도 아닙니다. 복소화는 (2)의 (i)에 의해 켤레와 순서를 바꿀 수 있는데, $\overline{iu} = -i\overline{u}$이고 $u \ne 0$이면 이것은 $i\overline{u}$와 다릅니다.
:::

## 확인 질문

:::check[u 가 실수인 원소라는 것을 시험함수로 알아볼 수 있는가?]
알아볼 수 있습니다. 실수값인 $\varphi \in C_c^\infty(\Omega)$에서 $\langle u, J_\Omega\varphi \rangle$의 허수부는 $\langle \operatorname{Im}u, J_\Omega\varphi \rangle$입니다. 이런 모든 $\varphi$에서 내적이 실수이면 (5)의 (iii)을 $\operatorname{Im}u$에 써서 $\operatorname{Im}u = 0$을 얻습니다. 거꾸로는 정의에서 바로 나옵니다.
:::

:::check[복소수값 시험함수에서 시험하면 조건이 더 강해지는가?]
약한 도함수에서는 그렇지 않습니다. (6)의 (i)에서 보듯이 실수값인 두 시험함수의 식을 하나에 $-i$를 곱해 더하면 복소수값 시험함수의 식이 됩니다. 양쪽이 둘째 자리에 대하여 켤레선형이라는 것만 씁니다.
:::
