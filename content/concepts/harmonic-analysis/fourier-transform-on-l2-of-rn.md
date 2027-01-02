---
title: 𝐋²(ℝⁿ) 의 푸리에 변환
title_en: The Fourier Transform on 𝐋²(ℝⁿ)
aliases: [푸리에–플랑셰렐 변환, 푸리에 곱셈 작용소, Fourier–Plancherel operator, Fourier multiplier on L^2]
kind: theorem
field: harmonic-analysis
msc: ["42B10", "42B15"]
level: grad
summary: "급감소함수의 푸리에 변환은 𝐋²(ℝⁿ;ℂ) 의 유니터리 작용소로 꼭 한 가지로 늘어난다. 약한 도함수는 변환 쪽에서 좌표를 곱하는 일이 되고, 변환 쪽에서 함수를 곱하는 작용소와 합성곱이 여기서 정해진다."
requires: [complex-field, complex-conjugate, complex-exponential-function, standard-inner-product, norm-in-inner-product-space, orthogonal-matrix, hilbert-space, extension-from-a-dense-subspace, integral-on-an-open-set, volume-of-the-n-ball, smooth-bump-functions, complex-valued-integrals-over-open-sets, square-integrable-functions-on-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, change-of-variables-in-l2, weak-derivative, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, rapidly-decreasing-functions-on-rn, fourier-transform-on-rn, fourier-transform-and-derivatives-on-rn, convolution-on-rn, fourier-inversion-on-rn, plancherel-formula-on-rn]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "17장 Fourier transforms in L²(ℝ^d), Theorem 17.1 (p.97)과 그 증명, Example 17.2 (p.98), Remark 17.3 (p.99)"
    checked: original
    note: "출처의 변환은 지수가 −iξx 이어서 내적의 등식과 역변환에 (2π)^{−d} 이 붙는다. 출처는 적분가능하고 제곱적분가능한 함수에서 시작해 L² 로 늘이고, 반전은 콤팩트 집합 밖에서 0인 매끄러운 함수에서 확인한 뒤 연속성으로 늘인다. 이 항목의 (1)은 급감소함수에서 시작한다. (2)의 (ii)는 Remark 17.3 이다. 예시 '지시함수의 변환'과 반례 '변환이 연속이 아닌 원소'는 Example 17.2 와 같은 대상이다. 이 항목의 증명은 르베그 측도를 쓰지 않도록 이 사이트에서 썼다."
  - ref: moretti-foundations-of-quantum-mechanics
    loc: "2장, Example 36 (pp.24–25), Example 44 (2)와 식 (31), (32) (p.27)"
    checked: original
    note: "출처는 슈바르츠 공간에서 정한 변환이 내적을 보존한다는 것과 조밀성으로 L² 의 유니터리 작용소로 늘어난다는 것을 말하고 확인은 연습으로 남긴다. 운동량 작용소를 변환 쪽의 좌표 곱셈으로 정하는 식 (31)이 이 항목의 (3)에 해당한다. 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Fourier Transforms 절, Theorem distr_plancherel, distributions.tex:1434–1448"
    checked: original
    note: "출처는 L² 의 푸리에 변환이 힐베르트 공간의 동형이라는 것과, 적분가능하고 제곱적분가능한 함수에서는 적분으로 정한 변환과 같다는 것을 증명 없이 진술한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
복소수의 연산은 [[complex-field]], 켤레는 [[complex-conjugate]], 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이다. $\langle x, \xi \rangle$는 [[standard-inner-product|ℝⁿ 의 표준내적]], $\lVert x \rVert$는 그 [[norm-in-inner-product-space|노름]]이고 $n$은 자연수이다. 공간 $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$, $\mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$, $J = J_{\mathbb{R}^n}$, $\mathsf{D}_ju$, $\mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$와 $\mathsf{M}_g$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]], 유계가 아닌 함수 $g$의 곱 $gu$와 "$gu$가 $\mathbf{L}^2$에 있다"는 말은 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 것이다. 함수의 푸리에 변환 $\mathsf{F}$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]], $\mathcal{S}(\mathbb{R}^n)$은 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]], 합성곱 $h * f$는 [[convolution-on-rn|ℝⁿ 의 합성곱]], 절대적분가능은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 것이다. $u, v \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$이다.

가역인 아핀 사상의 [[change-of-variables-in-l2|당김]]을 실수부와 허수부에 써서 다음 연속 선형사상들을 정한다. $a \in \mathbb{R}^n$, $\lambda > 0$이고 $P$는 [[orthogonal-matrix|직교행렬]]이다. 함수 $f \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$에서는 차례로 $Rf(x) = f(-x)$, $\tau_af(x) = f(x - a)$, $\delta_\lambda f(x) = f(x/\lambda)$, $\rho_Pf(x) = f(Px)$이고, $RJf = J(Rf)$와 같이 쓴다.

1. (**푸리에–플랑셰렐 변환**) 모든 $f \in \mathcal{S}(\mathbb{R}^n)$에서 $\mathbf{F}(Jf) = J(\mathsf{F}f)$인 연속 사상
   $$
   \mathbf{F} : \mathbf{L}^2(\mathbb{R}^n; \mathbb{C}) \to \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})
   $$
   가 정확히 하나 있다. $\mathbf{F}$는 복소 선형인 전단사이고
   $$
   \begin{gathered}
   \langle \mathbf{F}u, \mathbf{F}v \rangle = \langle u, v \rangle, \\
   \lVert \mathbf{F}u \rVert = \lVert u \rVert, \\
   \mathbf{F}\mathbf{F}u = Ru, \quad \mathbf{F}^{-1} = R\mathbf{F} = \mathbf{F}R, \\
   \mathbf{F}\overline{u} = R\,\overline{\mathbf{F}u}
   \end{gathered}
   $$
   이다.
2. (**함수**)
   - (i) $f \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$가 절대적분가능하면 $\mathsf{F}f \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$이고 $\mathbf{F}(Jf) = J(\mathsf{F}f)$이다.
   - (ii) $f \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$이고 자연수 $l$에 대하여 $f_l$이 $\lVert x \rVert \le l$에서 $f$, 그 밖에서 $0$인 함수이면, $f_l$은 절대적분가능하고 $J(\mathsf{F}f_l)$은 $\mathbf{F}(Jf)$로 수렴한다.
   - (iii) $w \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$가 절대적분가능하면 $\mathbf{F}^{-1}(Jw) = Jf$이다. 여기서 $f$는
     $$
     \begin{aligned}
     &f(x) \\
     &\quad = \int_{\mathbb{R}^n} w(\xi) \\
     &\qquad \cdot \exp(2\pi i\langle x, \xi \rangle)\,d\xi
     \end{aligned}
     $$
     인 연속함수이다.
   - (iv) (연속함수로 알아보기) $q : \mathbb{R}^n \to \mathbb{C}$가 연속이고 모든 자연수 $l$에서 $\operatorname{res}_{B(0, l)}u = J_{B(0, l)}(q|_{B(0, l)})$이면, $q \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$이고 $u = Jq$이다.
3. (**약한 도함수**) $j \in \{1, \dots, n\}$이고, $\xi$나 $x$에서의 값이 $j$번째 좌표인 함수를 $\xi_j$, $x_j$로 쓴다.
   - (i) $\mathsf{D}_ju$가 있는 것은 정확히 $\xi_j\mathbf{F}u$가 $\mathbf{L}^2$에 있을 때이고, 그때
     $$
     \mathbf{F}(\mathsf{D}_ju) = 2\pi i\,\xi_j\mathbf{F}u
     $$
     이다.
   - (ii) $x_ju$가 $\mathbf{L}^2$에 있는 것은 정확히 $\mathsf{D}_j\mathbf{F}u$가 있을 때이고, 그때 $\mathsf{D}_j\mathbf{F}u = \mathbf{F}(-2\pi i\,x_ju)$이다.
   - (iii) $u \in \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$인 것은 정확히 $\lVert \xi \rVert\mathbf{F}u$가 $\mathbf{L}^2$에 있을 때이고, 그때 $\lVert \mathsf{D}u \rVert = 2\pi\,\lVert\,\lVert \xi \rVert\mathbf{F}u\,\rVert$이다.
4. (**옮기기, 진동, 늘이기, 돌리기**) $e_a(x) = \exp(2\pi i\langle a, x \rangle)$로 쓰면
   $$
   \begin{gathered}
   \mathbf{F}\tau_au = e_{-a}\mathbf{F}u, \\
   \mathbf{F}(e_au) = \tau_a\mathbf{F}u, \\
   \mathbf{F}\delta_\lambda u = \lambda^n\,\delta_{1/\lambda}\mathbf{F}u, \\
   \mathbf{F}\rho_Pu = \rho_P\mathbf{F}u
   \end{gathered}
   $$
   이다.
5. (**푸리에 곱셈 작용소**) $m : \mathbb{R}^n \to \mathbb{C}$가 상자마다 적분가능하다고 하자. $m\mathbf{F}u$가 $\mathbf{L}^2$에 있는 $u$에 대하여
   $$
   m(\mathsf{D})u = \mathbf{F}^{-1}(m\mathbf{F}u)
   $$
   로 둔다. $\mathbb{R}^n$에서 뺄 수 있는 집합 밖에서만 정해진 $m$에도 같은 기호를 쓴다.
   - (i) 실수 $\beta$가 $|m| \le \beta$를 만족하면 $m(\mathsf{D})$는 모든 $u$에서 정해지고 $\lVert m(\mathsf{D})u \rVert \le \beta\lVert u \rVert$이며 $\langle m(\mathsf{D})u, v \rangle = \langle u, \overline{m}(\mathsf{D})v \rangle$이다. $m_1$, $m_2$가 유계이면 $(m_1m_2)(\mathsf{D}) = m_1(\mathsf{D})m_2(\mathsf{D})$이다.
   - (ii) $m$이 유계이면 $m(\mathsf{D})\tau_a = \tau_am(\mathsf{D})$이고, $\mathsf{D}_ju$가 있으면 $\mathsf{D}_jm(\mathsf{D})u$도 있고 $m(\mathsf{D})\mathsf{D}_ju$와 같다.
   - (iii) $m^\sharp(\xi) = \overline{m(-\xi)}$로 두면 $m(\mathsf{D})u$가 정해지는 모든 $u$에서 $\overline{m(\mathsf{D})u} = m^\sharp(\mathsf{D})\overline{u}$이다. 특히 무시할 수 있는 집합 밖에서 $m(-\xi) = \overline{m(\xi)}$이면 $m(\mathsf{D})$는 $\overline{u} = u$인 $u$를 그런 원소로 보낸다.
6. (**합성곱**) $h : \mathbb{R}^n \to \mathbb{C}$가 절대적분가능하다고 하자. $h * u = (\mathsf{F}h)(\mathsf{D})u$로 둔다.
   - (i) $\lVert h * u \rVert \le \bigl(\int_{\mathbb{R}^n} |h|\bigr)\lVert u \rVert$이다. $f : \mathbb{R}^n \to \mathbb{C}$가 연속이고 유계이며 절대적분가능하면 $h * f \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$이고 $h * (Jf) = J(h * f)$이다.
   - (ii) $h \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$이기도 하면
     $$
     q(x) = \langle u, J\bigl(\overline{h(x - \cdot)}\bigr) \rangle
     $$
     로 정한 $q : \mathbb{R}^n \to \mathbb{C}$는 연속이고 $|q| \le \lVert Jh \rVert\,\lVert u \rVert$이며 $h * u = Jq$이다.
:::

:::english
The operations of complex numbers, the conjugate and the complex exponential function $\exp$ are those of their entries. $\langle x, \xi \rangle$ is the standard inner product on $\mathbb{R}^n$, $\lVert x \rVert$ its norm and $n$ a natural number. The spaces $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$, $\mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$, $J = J_{\mathbb{R}^n}$, $\mathsf{D}_ju$, $\mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$ and $\mathsf{M}_g$ are those of the entry on complex-valued $\mathbf{L}^2$ and Sobolev spaces; the product $gu$ with an unbounded function $g$ and the phrase "$gu$ is in $\mathbf{L}^2$" are those of the entry on multiplying elements of $\mathbf{L}^2$ by unbounded functions. The Fourier transform $\mathsf{F}$ of functions, $\mathcal{S}(\mathbb{R}^n)$, the convolution $h * f$ and absolute integrability are those of the entries on the Fourier transform on $\mathbb{R}^n$, rapidly decreasing functions on $\mathbb{R}^n$, convolution on $\mathbb{R}^n$ and complex-valued integrals over open sets. Here $u, v \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$.

Applying pullbacks by invertible affine maps to real and imaginary parts, we define the following continuous linear maps. Here $a \in \mathbb{R}^n$, $\lambda > 0$ and $P$ is an orthogonal matrix. On a function $f \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$ they are, in order, $Rf(x) = f(-x)$, $\tau_af(x) = f(x - a)$, $\delta_\lambda f(x) = f(x/\lambda)$, $\rho_Pf(x) = f(Px)$, and we write $RJf = J(Rf)$ and so on.

1. (**Fourier–Plancherel transform**) There is exactly one continuous map
   $$
   \mathbf{F} : \mathbf{L}^2(\mathbb{R}^n; \mathbb{C}) \to \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})
   $$
   with $\mathbf{F}(Jf) = J(\mathsf{F}f)$ for all $f \in \mathcal{S}(\mathbb{R}^n)$. $\mathbf{F}$ is a complex linear bijection and
   $$
   \begin{gathered}
   \langle \mathbf{F}u, \mathbf{F}v \rangle = \langle u, v \rangle, \\
   \lVert \mathbf{F}u \rVert = \lVert u \rVert, \\
   \mathbf{F}\mathbf{F}u = Ru, \quad \mathbf{F}^{-1} = R\mathbf{F} = \mathbf{F}R, \\
   \mathbf{F}\overline{u} = R\,\overline{\mathbf{F}u}.
   \end{gathered}
   $$
2. (**Functions**)
   - (i) If $f \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$ is absolutely integrable, then $\mathsf{F}f \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$ and $\mathbf{F}(Jf) = J(\mathsf{F}f)$.
   - (ii) If $f \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$ and, for a natural number $l$, $f_l$ is the function equal to $f$ for $\lVert x \rVert \le l$ and to $0$ elsewhere, then $f_l$ is absolutely integrable and $J(\mathsf{F}f_l)$ converges to $\mathbf{F}(Jf)$.
   - (iii) If $w \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$ is absolutely integrable, then $\mathbf{F}^{-1}(Jw) = Jf$, where $f$ is the continuous function
     $$
     \begin{aligned}
     &f(x) \\
     &\quad = \int_{\mathbb{R}^n} w(\xi) \\
     &\qquad \cdot \exp(2\pi i\langle x, \xi \rangle)\,d\xi.
     \end{aligned}
     $$
   - (iv) (Recognising a continuous function) If $q : \mathbb{R}^n \to \mathbb{C}$ is continuous and $\operatorname{res}_{B(0, l)}u = J_{B(0, l)}(q|_{B(0, l)})$ for every natural number $l$, then $q \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$ and $u = Jq$.
3. (**Weak derivatives**) Let $j \in \{1, \dots, n\}$, and write $\xi_j$, $x_j$ for the function whose value at $\xi$ or $x$ is the $j$-th coordinate.
   - (i) $\mathsf{D}_ju$ exists exactly when $\xi_j\mathbf{F}u$ is in $\mathbf{L}^2$, and then
     $$
     \mathbf{F}(\mathsf{D}_ju) = 2\pi i\,\xi_j\mathbf{F}u.
     $$
   - (ii) $x_ju$ is in $\mathbf{L}^2$ exactly when $\mathsf{D}_j\mathbf{F}u$ exists, and then $\mathsf{D}_j\mathbf{F}u = \mathbf{F}(-2\pi i\,x_ju)$.
   - (iii) $u \in \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$ exactly when $\lVert \xi \rVert\mathbf{F}u$ is in $\mathbf{L}^2$, and then $\lVert \mathsf{D}u \rVert = 2\pi\,\lVert\,\lVert \xi \rVert\mathbf{F}u\,\rVert$.
4. (**Translation, oscillation, dilation, rotation**) With $e_a(x) = \exp(2\pi i\langle a, x \rangle)$,
   $$
   \begin{gathered}
   \mathbf{F}\tau_au = e_{-a}\mathbf{F}u, \\
   \mathbf{F}(e_au) = \tau_a\mathbf{F}u, \\
   \mathbf{F}\delta_\lambda u = \lambda^n\,\delta_{1/\lambda}\mathbf{F}u, \\
   \mathbf{F}\rho_Pu = \rho_P\mathbf{F}u.
   \end{gathered}
   $$
5. (**Fourier multipliers**) Let $m : \mathbb{R}^n \to \mathbb{C}$ be integrable on every box. For $u$ such that $m\mathbf{F}u$ is in $\mathbf{L}^2$ put
   $$
   m(\mathsf{D})u = \mathbf{F}^{-1}(m\mathbf{F}u).
   $$
   The same notation is used for $m$ defined only outside a removable set of $\mathbb{R}^n$.
   - (i) If a real $\beta$ satisfies $|m| \le \beta$, then $m(\mathsf{D})$ is defined for every $u$, $\lVert m(\mathsf{D})u \rVert \le \beta\lVert u \rVert$ and $\langle m(\mathsf{D})u, v \rangle = \langle u, \overline{m}(\mathsf{D})v \rangle$. If $m_1$, $m_2$ are bounded, then $(m_1m_2)(\mathsf{D}) = m_1(\mathsf{D})m_2(\mathsf{D})$.
   - (ii) If $m$ is bounded, then $m(\mathsf{D})\tau_a = \tau_am(\mathsf{D})$, and if $\mathsf{D}_ju$ exists, so does $\mathsf{D}_jm(\mathsf{D})u$, and it equals $m(\mathsf{D})\mathsf{D}_ju$.
   - (iii) With $m^\sharp(\xi) = \overline{m(-\xi)}$ we have $\overline{m(\mathsf{D})u} = m^\sharp(\mathsf{D})\overline{u}$ for every $u$ for which $m(\mathsf{D})u$ is defined. In particular, if $m(-\xi) = \overline{m(\xi)}$ outside a negligible set, then $m(\mathsf{D})$ sends elements $u$ with $\overline{u} = u$ to such elements.
6. (**Convolution**) Let $h : \mathbb{R}^n \to \mathbb{C}$ be absolutely integrable. Put $h * u = (\mathsf{F}h)(\mathsf{D})u$.
   - (i) $\lVert h * u \rVert \le \bigl(\int_{\mathbb{R}^n} |h|\bigr)\lVert u \rVert$. If $f : \mathbb{R}^n \to \mathbb{C}$ is continuous, bounded and absolutely integrable, then $h * f \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$ and $h * (Jf) = J(h * f)$.
   - (ii) If also $h \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$, then the function $q : \mathbb{R}^n \to \mathbb{C}$ defined by
     $$
     q(x) = \langle u, J\bigl(\overline{h(x - \cdot)}\bigr) \rangle
     $$
     is continuous, $|q| \le \lVert Jh \rVert\,\lVert u \rVert$, and $h * u = Jq$.
:::

## 직관

[[plancherel-formula-on-rn|플랑셰렐 공식]]은 급감소함수의 길이가 변환해도 그대로라고 말합니다. 길이를 지키는 사상은 연속이므로 조밀한 곳에서 정하면 전체로 늘어납니다. 그래서 적분으로 쓸 수 없는 원소에도 변환이 생깁니다. 대신 $\mathbf{F}u$는 함수가 아니라 $\mathbf{L}^2$의 원소이고, 일반적으로 점 $\xi$에서의 값을 말할 수 없습니다.

이 확장이 쓸모 있는 까닭은 미분이 곱셈으로 바뀌기 때문입니다. 미분방정식의 해를 찾는 일이 변환 쪽에서는 점마다 나누는 일이 됩니다. (3)은 그 대응에 빠진 것이 없다고 말합니다. 약한 도함수가 있는 원소는 변환 쪽에서 좌표를 곱해도 $\mathbf{L}^2$에 남는 원소와 정확히 같습니다. 매끄러울수록 변환이 멀리서 작고, 멀리서 작을수록 변환이 매끄럽습니다.

(5)의 $m(\mathsf{D})$는 진동수 $\xi$인 성분에 $m(\xi)$를 곱하는 작용소입니다. $m = 2\pi i\xi_j$이면 편미분이고, $m = \exp(-4\pi^2t\lVert \xi \rVert^2)$이면 시간 $t$ 동안 열이 퍼지는 일입니다. 진동수마다 따로 일하므로 이런 작용소들은 서로 순서를 바꿀 수 있습니다.

## 증명

:::idea
급감소함수에서 이미 아는 등식을 조밀성과 연속성으로 모든 원소에 옮긴다. 원소가 어떤 함수에서 왔는지를 물을 때에는 시험함수와의 내적을 비교한다. 콤팩트 집합 밖에서 $0$인 매끄러운 함수가 모두 급감소함수의 변환이라는 것이 이 비교를 가능하게 한다.
:::

:::hint
(3)의 (i)에서 $\mathbf{F}w = 2\pi i\,\xi_j\mathbf{F}u$를 보이려면, $\psi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$를 $\psi = \mathsf{F}f$로 쓰라. $f$는 콤팩트 집합 밖에서 $0$이 아닐 수 있으므로 약한 도함수의 등식을 먼저 급감소함수까지 넓혀야 한다.
:::

:::hint
(6)의 (ii)는 양쪽을 $J\varphi$와 내적해 $u$에 대하여 연속인 식으로 만든 뒤 $u = Jf$에서 확인하라.
:::

:::proof
복소수값 𝐋² 과 소볼레프 공간의 번호를 "복소 (5)", 유계가 아닌 함수를 𝐋² 에서 곱하기의 번호를 "곱 (2)"처럼 적는다. $B_l = B(0, l)$로 쓴다.

**(1).** $C_c^\infty(\mathbb{R}^n; \mathbb{C}) \subseteq \mathcal{S}(\mathbb{R}^n)$이므로([[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 (3)) $J\mathcal{S}(\mathbb{R}^n)$은 복소 (5)에 의해 조밀한 부분공간이다. $Jf$에 $J(\mathsf{F}f)$를 대응시키는 사상은 $J\mathcal{S}(\mathbb{R}^n)$에서 잘 정해진다. 연속함수 $f$는 $Jf$로 정해지기 때문이다(복소 (4)). [[plancherel-formula-on-rn|ℝⁿ 의 플랑셰렐 공식]]의 (2)에 의해 이 사상은 내적을 보존하고, [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (5)에 의해 상은 $J\mathcal{S}(\mathbb{R}^n)$이다. [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)와 (6)에 의해 연속인 연장 $\mathbf{F}$가 정확히 하나 있고, 그것은 내적을 보존하는 전단사이다.

급감소함수 $f$에서 $\mathsf{F}\mathsf{F}f = Rf$(반전 공식의 (5)), $\mathsf{F}(Rf) = R\mathsf{F}f$, $\mathsf{F}\overline{f} = R\,\overline{\mathsf{F}f}$([[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]]의 (3)과 (6))이다. 모든 사상이 연속이므로 $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$에서도 같다. $RR = 1$이므로 $(R\mathbf{F})\mathbf{F} = 1 = \mathbf{F}(\mathbf{F}R)$이고, $R\mathbf{F} = \mathbf{F}R$이 역이다.

**(2)의 (iv).** $\int_{B_l} |q|^2 = \lVert \operatorname{res}_{B_l}u \rVert^2 \le \lVert u \rVert^2$이고 콤팩트 집합은 어떤 $B_l$에 포함되므로 $\int_{\mathbb{R}^n} |q|^2 \le \lVert u \rVert^2$이다. 따라서 $q \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$이다. 모든 $l$에서 $\operatorname{res}_{B_l}(u - Jq) = 0$이므로 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (7)에 의해 $u = Jq$이다.

**(2)의 (i)–(iii).** (i) $\psi \in C_c^\infty(B_l; \mathbb{C})$를 $0$으로 늘인 함수를 다시 $\psi$로 쓰고, $\mathsf{F}g = \psi$인 $g \in \mathcal{S}(\mathbb{R}^n)$을 반전 공식의 (5)로 얻는다. 플랑셰렐 공식의 (4)에 의해
$$
\begin{aligned}
&\langle \mathbf{F}(Jf), J\psi \rangle = \langle Jf, Jg \rangle \\
&\quad = \int_{\mathbb{R}^n} f\,\overline{g} = \int_{B_l} \mathsf{F}f\,\overline{\psi}
\end{aligned}
$$
이다. $\mathsf{F}f$는 연속이고 유계이므로 $B_l$에서 제곱적분가능하고, 이 등식은 $\operatorname{res}_{B_l}\mathbf{F}(Jf)$와 $J_{B_l}(\mathsf{F}f|_{B_l})$이 모든 $J_{B_l}\psi$와 같은 내적을 갖는다는 말이다. 둘은 같고(복소 (5)), (iv)를 $q = \mathsf{F}f$에 쓰면 된다.

(ii) 닫힌 공 $C(0, l)$은 조르당 가측인 콤팩트 집합이므로([[volume-of-the-n-ball|n차원 공의 부피]]) [[integral-on-an-open-set|열린집합 위의 적분]]의 (5)의 (ii)에 의해 $f_l$과 $|f_l|^2$은 절대적분가능하다. 같은 항목의 (3)의 (i)에 의해 $\lVert Jf - Jf_l \rVert^2 = \int |f|^2 - \int_{C(0, l)} |f|^2$은 $0$으로 수렴한다. $\mathbf{F}$의 연속과 (i)을 쓴다.

(iii) (i)에 의해 $\mathbf{F}^{-1}(Jw) = R\mathbf{F}(Jw) = J(R\mathsf{F}w)$이고 $R\mathsf{F}w(x) = \mathsf{F}w(-x)$가 적힌 적분이다.

**(3)의 (i).** 먼저 $z = \xi_j\mathbf{F}u$가 $\mathbf{L}^2$에 있다고 하자. $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$이면 [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (4)에 의해 $\mathsf{F}(\partial_j\varphi) = 2\pi i\,\xi_j\mathsf{F}\varphi$이고, $\xi_j\mathsf{F}\varphi$는 제곱적분가능하므로 곱 (2)의 (ii)와 (3)의 (iii)에 의해
$$
\begin{aligned}
&\langle u, J\partial_j\varphi \rangle = \langle \mathbf{F}u, 2\pi i\,\xi_jJ\mathsf{F}\varphi \rangle \\
&\quad = -2\pi i\,\langle z, J\mathsf{F}\varphi \rangle \\
&\quad = -\langle \mathbf{F}^{-1}(2\pi i\,z), J\varphi \rangle
\end{aligned}
$$
이다. 복소 (6)에 의해 $\mathsf{D}_ju = \mathbf{F}^{-1}(2\pi i\,z)$이다.

거꾸로 $w = \mathsf{D}_ju$가 있다고 하자. $\chi$를 $C(0, 1)$과 $B(0, 2)$의 [[smooth-bump-functions|범프 함수]], $f \in \mathcal{S}(\mathbb{R}^n)$이라 하고 $\chi_l(x) = \chi(x/l)$로 둔다. $\chi_lf \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$이고
$$
\partial_j(\chi_lf) = \chi_l\,\partial_jf + \tfrac{1}{l}(\partial_j\chi)(x/l)\,f
$$
이다. $l \to \infty$일 때 복소 (7)에 의해 $J(\chi_lf)$는 $Jf$로, $J(\chi_l\partial_jf)$는 $J\partial_jf$로 수렴하고, 마지막 항의 노름은 $\frac{1}{l}\sup|\partial_j\chi|\,\lVert Jf \rVert$ 이하이다. 따라서 복소 (6)의 등식이 $f$에서도 성립한다. 곧 $\langle u, J\partial_jf \rangle = -\langle w, Jf \rangle$이다.

$\psi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$에 대하여 $\mathsf{F}f = \psi$인 $f \in \mathcal{S}(\mathbb{R}^n)$을 잡으면
$$
\begin{aligned}
&\langle \mathbf{F}w, J\psi \rangle = \langle w, Jf \rangle = -\langle u, J\partial_jf \rangle \\
&\quad = -\langle \mathbf{F}u, J(2\pi i\,\xi_j\psi) \rangle \\
&\quad = 2\pi i\,\langle \mathbf{F}u, J(\xi_j\psi) \rangle
\end{aligned}
$$
이다. 곱 (1)의 (i)에 의해 $\xi_j\mathbf{F}u$가 $\mathbf{L}^2$에 있고 $\frac{1}{2\pi i}\mathbf{F}w$와 같다.

**(3)의 (ii), (iii).** $v = \mathbf{F}u$라 하면 $\mathbf{F}v = Ru$이다. (i)에 의해 $\mathsf{D}_jv$가 있는 것은 정확히 $\xi_jRu$가 $\mathbf{L}^2$에 있을 때이고, 곱 (2)의 (ix)를 $T(x) = -x$에 쓰면 이것은 $x_ju$가 $\mathbf{L}^2$에 있다는 것과 같으며 $\xi_jRu = -R(x_ju)$이다. 그때 $\mathbf{F}\mathsf{D}_jv = -2\pi i\,R(x_ju)$이고, $\mathbf{F}^{-1} = \mathbf{F}R$을 쓰면 $\mathsf{D}_jv = \mathbf{F}(-2\pi i\,x_ju)$이다.

(iii) $\lVert \xi \rVert^2 = \sum_j |\xi_j|^2$이므로 (i)과 곱 (2)의 (iv)에서 나온다.

**(4).** $u = Jf$, $f \in \mathcal{S}(\mathbb{R}^n)$이면 ℝⁿ 의 푸리에 변환의 (2)와 (3)이다. 모든 사상이 연속이므로 모든 $u$에서 성립한다.

**(5).** (i)은 복소 (7)과 $\mathbf{F}$가 유니터리라는 것에서 나온다. 뺄 수 있는 집합 밖에서만 정해진 유계 함수는 그 집합에서 $0$으로 두어도 작용소가 같다.

(ii) 앞의 식은 (4)와, $m$과 $e_{-a}$를 곱하는 순서를 바꿀 수 있다는 것이다. $\mathsf{D}_ju$가 있으면 $\xi_j\mathbf{F}u$가 있으므로 곱 (2)의 (v)에 의해 $(m\xi_j)\mathbf{F}u = m(\xi_j\mathbf{F}u)$가 있다. $m\mathbf{F}u$도 있으므로 같은 번호에 의해 $\xi_j(m\mathbf{F}u)$가 있고 이것과 같다. (3)의 (i)을 $m(\mathsf{D})u$에 쓴다.

(iii) (1)과 곱 (2)의 (vii), (ix)에 의해
$$
\begin{aligned}
&\mathbf{F}\,\overline{m(\mathsf{D})u} = R\,\overline{m\mathbf{F}u} \\
&\quad = R(\overline{m}\,\overline{\mathbf{F}u}) = m^\sharp R\,\overline{\mathbf{F}u} \\
&\quad = m^\sharp\mathbf{F}\overline{u}
\end{aligned}
$$
이다. 무시할 수 있는 집합 밖에서 $m^\sharp = m$이면 곱 (2)의 (vii)을 쓴다.

**(6).** (i) $\mathsf{F}h$는 연속이고 $|\mathsf{F}h| \le \int |h|$이므로 첫 부등식은 (5)의 (i)이다. $f$가 연속이고 유계이며 절대적분가능하면 [[convolution-on-rn|ℝⁿ 의 합성곱]]의 (1)과 (2)에 의해 $h * f$도 그렇고 $\mathsf{F}(h * f) = \mathsf{F}h\,\mathsf{F}f$이다. 연속이고 유계이며 절대적분가능한 함수는 제곱적분가능하므로 (2)의 (i)에 의해
$$
\begin{aligned}
\mathbf{F}J(h * f) &= J(\mathsf{F}h\,\mathsf{F}f) \\
&= (\mathsf{F}h)\,\mathbf{F}(Jf)
\end{aligned}
$$
이다.

(ii) $x$에서의 값이 $J(h(x - \cdot))$인 사상은 변수변환의 (4)에 의해 연속이고 그 노름은 $\lVert Jh \rVert$이다. 따라서 $q$는 연속이고 적힌 부등식을 만족한다. $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$를 고정하자.
$$
\langle h * u, J\varphi \rangle = \int_{\mathbb{R}^n} q\,\overline{\varphi}
$$
의 두 쪽은 $u$에 대하여 선형이고, 크기가 각각 $\lVert u \rVert$의 상수배 이하이므로 연속이다. $u = Jf$, $f \in C_c(\mathbb{R}^n; \mathbb{C})$이면 $q(x) = \int h(x - y)f(y)\,dy = (h * f)(x)$이므로(합성곱의 (1)) (i)에 의해 등식이 성립한다. 이런 $Jf$는 조밀하므로 모든 $u$에서 성립한다. 따라서 모든 $l$에서 $\operatorname{res}_{B_l}(h * u) = J_{B_l}(q|_{B_l})$이고, (2)의 (iv)에 의해 $h * u = Jq$이다.
:::

## 예시와 반례

:::example[지시함수의 변환]
$n = 1$이고 $f$가 $[-\frac{1}{2}, \frac{1}{2}]$의 지시함수라 합시다. $\mathsf{F}f(\xi) = \dfrac{\sin(\pi\xi)}{\pi\xi}$($\xi = 0$에서는 $1$)입니다. 이 함수는 절대적분가능하지 않지만, (2)의 (i)에 의해 제곱적분가능하고
$$
\int_{-\infty}^{\infty} \frac{\sin^2(\pi\xi)}{\pi^2\xi^2}\,d\xi = \int |f|^2 = 1
$$
입니다.
:::

:::example[둘째 도함수를 라플라시안 하나로 누르기]
$u = J\varphi$, $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$라 하고, $\xi \ne 0$에서 $m(\xi) = \dfrac{\xi_j\xi_k}{\lVert \xi \rVert^2}$로 둡시다. $|m| \le 1$이고 $-4\pi^2\xi_j\xi_k = m(\xi)\cdot(-4\pi^2\lVert \xi \rVert^2)$이므로 $J(\partial_j\partial_k\varphi) = m(\mathsf{D})J(\operatorname{lap}\varphi)$입니다. (5)의 (i)에 의해
$$
\lVert J(\partial_j\partial_k\varphi) \rVert \le \lVert J(\operatorname{lap}\varphi) \rVert
$$
입니다. $j \ne k$이면 $|m| \le \frac{1}{2}$이므로 오른쪽에 $\frac{1}{2}$을 곱해도 됩니다.
:::

:::counterexample[끊어진 함수에는 약한 도함수가 없다]
첫 예의 $f$에서 $\xi\,\mathsf{F}f(\xi) = \dfrac{\sin(\pi\xi)}{\pi}$입니다. 이 함수의 제곱의 적분은 $\infty$이므로 $\xi\mathbf{F}(Jf)$는 $\mathbf{L}^2$에 없고, (3)의 (i)에 의해 $\mathsf{D}_1(Jf)$는 없습니다. 끊어진 곳을 뺀 모든 점에서 $f' = 0$이라는 것만으로는 약한 도함수가 생기지 않습니다.
:::

:::counterexample[변환이 연속이 아닌 원소]
$n = 1$이고 $u = \mathbf{F}^{-1}(Jf)$, $f$는 첫 예의 지시함수라 합시다. (2)의 (iii)에 의해 $u = Jq$, $q(x) = \dfrac{\sin(\pi x)}{\pi x}$이고 $q$는 연속입니다. 그런데 $\mathbf{F}u = Jf$는 연속함수가 주는 원소가 아닙니다. 연속함수 $p$가 $Jp = Jf$이면 $p$는 $|\xi| < \frac{1}{2}$에서 $1$, $|\xi| > \frac{1}{2}$에서 $0$이어야 하기 때문입니다. $q$가 절대적분가능했다면 $\mathsf{F}q$가 그런 연속함수였을 것입니다.
:::

## 확인 질문

:::check[𝐅 를 네 번 이어서 쓰면 무엇이 되는가?]
$\mathbf{F}\mathbf{F} = R$이고 $RR = 1$이므로 항등사상입니다.
:::

:::check[실수 함수에서 온 원소 u 에 대하여 𝐅u 는 어떤 대칭을 갖는가?]
$\overline{u} = u$이므로 (1)에 의해 $\mathbf{F}u = R\,\overline{\mathbf{F}u}$입니다. 함수로 말하면 $\mathsf{F}f(-\xi) = \overline{\mathsf{F}f(\xi)}$입니다.
:::

:::check[(2)의 (ii)가 필요한 까닭은 무엇인가?]
$f$가 제곱적분가능하지만 절대적분가능하지 않으면 변환의 적분이 없기 때문입니다. 공에서 자른 $f_l$의 변환은 적분으로 쓸 수 있고, 그것들이 $\mathbf{L}^2$의 노름으로 $\mathbf{F}(Jf)$에 다가갑니다. 점마다 수렴한다는 말은 아닙니다.
:::
