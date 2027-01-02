---
title: 양자 조화진동자
title_en: The Quantum Harmonic Oscillator
aliases: [조화진동자, 사다리 작용소, 생성 연산자와 소멸 연산자, harmonic oscillator, ladder operators, creation and annihilation operators]
kind: theorem
field: partial-differential-equations
msc: ["81Q05", "35J10", "35P10", "33C45"]
level: grad
summary: 용수철에 매인 입자의 슈뢰딩거 방정식을 에르미트 함수로 끝까지 푼다. 에너지가 같은 간격으로 늘어선다는 것, 고유함수가 완비라는 것, 해밀토니언의 정의역과 시간에 따르는 해를 증명하고, 진동수를 바꾸거나 차원을 늘린 경우까지 다룬다.
requires: [hermite-functions, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, fourier-transform-on-l2-of-rn, sobolev-spaces-on-rn-by-fourier, unitary-groups-and-their-generators, orthonormal-basis-of-a-hilbert-space, stone-weierstrass-theorem, smooth-bump-functions, rapidly-decreasing-functions-on-rn]
proof: full
sources:
  - ref: rosu-elementary-quantum-mechanics
    loc: "5장 (pp.89–103), 식 (9)–(79), (94)–(115)"
    checked: original
    note: "출처는 상수 ħ, m, ω 를 둔 채로 합류 초기하함수의 급수를 끊어 에너지 (36)과 고유함수 (38)을 얻고(pp.91–93), 이어서 사다리 작용소 (39)–(66)을 소개하고 바닥 상태에서 들뜬상태 (79)를 쌓는다(pp.93–98). pp.100–103 은 3차원 조화진동자를 구면좌표로 풀어 에너지 (114)를 얻는데, 그 준위는 예시 '삼차원의 준위'의 것과 같고 이 항목의 (6)은 직교좌표의 곱으로 얻는다. 이 항목의 (2)의 완비성, (3)의 정의역, (4)의 증명은 이 사이트에서 썼다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 3 (pp.22–25)"
    checked: original
    note: "출처의 방정식은 −u″ + x²u = Eu 여서 고윳값이 이 항목의 두 배인 2k + 1 이다. 사다리 작용소는 pp.23–24, 여러 차원에서 곱으로 나누는 것은 p.25 에 있다."
  - ref: moretti-foundations-of-quantum-mechanics
    loc: "§2.1, 따름정리 43 (p.26), 예 44 (3) (p.28)"
    checked: original
    note: "급히 감소하는 함수를 정의역으로 하는 조화진동자의 작용소가 에르미트 함수의 기저를 고유벡터로 가지므로 본질적으로 자기수반이라고 적는다. 고윳값 ω(n + ½)은 이 항목의 (5)의 것이다. 기저라는 것의 증명은 다른 책으로 미룬다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbf{L}^2$, $\mathbf{H}^k$은 $\mathbf{L}^2(\mathbb{R}; \mathbb{C})$, $\mathbf{H}^k(\mathbb{R}; \mathbb{C})$를 줄인 것이고([[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]) $J$, $\mathsf{D}$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이다. $xu$, $x^2u$와 "$\mathbf{L}^2$에 있다"는 말은 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 것이다. $\eta_n$은 [[hermite-functions|에르미트 함수]]이고 $n$은 $0$ 이상인 정수이다. $e_n = J\eta_n$으로, $u \in \mathbf{L}^2$에 대하여 $c_n(u) = \langle u, e_n \rangle$으로 쓴다.
$$
\begin{aligned}
\mathcal{X} &= \{u \in \mathbf{H}^1 : xu \in \mathbf{L}^2\}, \\
\mathcal{D} &= \{u \in \mathbf{H}^2 : x^2u \in \mathbf{L}^2\}, \\
Au &= \tfrac12\bigl(-\mathsf{D}\mathsf{D}u + x^2u\bigr) \quad (u \in \mathcal{D})
\end{aligned}
$$
로 둔다. $A$를 (진동수가 $1$인) **조화진동자**(harmonic oscillator)의 해밀토니언이라 한다. [[rapidly-decreasing-functions-on-rn|급감소함수]] $f \in \mathcal{S}(\mathbb{R})$에 대하여 $x$에서의 값이
$$
\begin{aligned}
\mathsf{a}f(x) &= \frac{xf(x) + f'(x)}{\sqrt2}, \\
\mathsf{a}^*f(x) &= \frac{xf(x) - f'(x)}{\sqrt2}
\end{aligned}
$$
인 함수를 $\mathsf{a}f$, $\mathsf{a}^*f$로 쓰고, $u \in \mathcal{X}$에 대하여 $\mathsf{a}u = \frac{1}{\sqrt2}(xu + \mathsf{D}u)$, $\mathsf{a}^*u = \frac{1}{\sqrt2}(xu - \mathsf{D}u)$로 둔다. $\mathsf{a}$를 내림 작용소, $\mathsf{a}^*$를 올림 작용소라 하고 둘을 **사다리 작용소**(ladder operators)라 한다.

다음이 성립한다.

1. (**사다리**) $f \in \mathcal{S}(\mathbb{R})$이면
   $$
   \begin{aligned}
   \mathsf{a}\mathsf{a}^*f - \mathsf{a}^*\mathsf{a}f &= f, \\
   \tfrac12(-f'' + x^2f) &= \mathsf{a}^*\mathsf{a}f + \tfrac12f
   \end{aligned}
   $$
   이다. 또 $\mathsf{a}\eta_n = \sqrt n\,\eta_{n-1}$, $\mathsf{a}^*\eta_n = \sqrt{n + 1}\,\eta_{n+1}$이다($n = 0$이면 $\mathsf{a}\eta_0 = 0$이다).
2. (**에너지 준위**) $\{e_n : n \ge 0\}$은 $\mathbf{L}^2$의 [[orthonormal-basis-of-a-hilbert-space|정규직교 기저]]이고 $Ae_n = (n + \frac12)e_n$이다. $\lambda \in \mathbb{C}$이고 $0$이 아닌 $u \in \mathcal{D}$가 $Au = \lambda u$를 만족하면 어떤 $n$에서 $\lambda = n + \frac12$이고 $u$는 $e_n$의 상수배이다.
3. (**정의역과 에너지**)
   - (i) $u \in \mathbf{L}^2$이 $\mathcal{X}$의 원소인 것은 정확히 $\sum_n n|c_n(u)|^2 < \infty$일 때이다. $u, v \in \mathcal{X}$이면
     $$
     \begin{aligned}
     &\tfrac12\langle \mathsf{D}v, \mathsf{D}u \rangle + \tfrac12\langle xv, xu \rangle \\
     &\quad = \sum_{n=0}^{\infty}(n + \tfrac12)c_n(v)\overline{c_n(u)}
     \end{aligned}
     $$
     이다. 따라서 $\frac12(\lVert \mathsf{D}u \rVert^2 + \lVert xu \rVert^2) \ge \frac12\lVert u \rVert^2$이고, 등호는 정확히 $u$가 $e_0$의 상수배일 때 성립한다.
   - (ii) $u \in \mathbf{L}^2$이 $\mathcal{D}$의 원소인 것은 정확히 $\sum_n n^2|c_n(u)|^2 < \infty$일 때이다. $u \in \mathcal{D}$이면 $c_n(Au) = (n + \frac12)c_n(u)$이고 $\lVert x^2u \rVert \le 3\lVert Au \rVert$, $\lVert \mathsf{D}\mathsf{D}u \rVert \le 5\lVert Au \rVert$이다.
4. (**시간에 따르는 해**) 생성작용소가 정의역이 $\mathcal{D}$인 $A$인 [[unitary-groups-and-their-generators|유니터리 군]] $U$가 정확히 하나 있고
   $$
   U(t)u = \sum_{n=0}^{\infty}e^{-i(n + \frac12)t}c_n(u)e_n
   $$
   이다. 모든 $u \in \mathbf{L}^2$에서 $U(2\pi)u = -u$이다.
5. (**진동수가 $\omega$일 때**) $\omega > 0$이고 $S_\omega : \mathbf{L}^2 \to \mathbf{L}^2$이 $S_\omega Jf = J\bigl(\omega^{1/4}f(\sqrt\omega\,x)\bigr)$인 유니터리 사상이라 하자. $u \in \mathcal{D}$에 대하여 $A_\omega u = \frac12(-\mathsf{D}\mathsf{D}u + \omega^2x^2u)$로 두면 $S_\omega\mathcal{D} = \mathcal{D}$이고 $A_\omega S_\omega = \omega S_\omega A$이다. 따라서 $A_\omega$의 고윳값은 $\omega(n + \frac12)$이고, $\omega^{1/4}\eta_n(\sqrt\omega\,x)$가 주는 원소들이 고유벡터로 된 정규직교 기저이다.
6. (**여러 변수**) $d$가 자연수이고 $\alpha = (\alpha_1, \dots, \alpha_d)$가 $0$ 이상인 정수의 열일 때 $|\alpha| = \alpha_1 + \dots + \alpha_d$, $\eta_\alpha(x) = \prod_{j=1}^{d}\eta_{\alpha_j}(x_j)$로 쓴다. $\{J\eta_\alpha\}$는 $\mathbf{L}^2(\mathbb{R}^d; \mathbb{C})$의 정규직교 기저이다. $u \in \mathbf{H}^2(\mathbb{R}^d; \mathbb{C})$이고 $\lVert x \rVert^2u \in \mathbf{L}^2$인 것은 정확히 $\sum_\alpha|\alpha|^2|\langle u, J\eta_\alpha \rangle|^2 < \infty$일 때이고, 그런 $u$에서
   $$
   \begin{aligned}
   &\tfrac12\bigl(-\operatorname{lap}u + \lVert x \rVert^2u\bigr) \\
   &\quad = \sum_\alpha\Bigl(|\alpha| + \frac d2\Bigr)\langle u, J\eta_\alpha \rangle J\eta_\alpha
   \end{aligned}
   $$
   이다. 따라서 고윳값은 $N + \frac d2$ ($N = 0, 1, 2, \dots$)이고 그 중복도는 $\binom{N + d - 1}{d - 1}$이다.
7. (**고전역학에서 갈 수 없는 곳**) 바닥 상태 $\eta_0$의 에너지 $\frac12$보다 퍼텐셜 $\frac12x^2$이 큰 곳에서 입자를 발견할 확률은
   $$
   \begin{aligned}
   &\int_{\{|x| > 1\}}\eta_0(x)^2\,dx \\
   &\quad = \frac{2}{\sqrt\pi}\int_1^\infty e^{-x^2}dx
   \end{aligned}
   $$
   이고 약 $0.1573$이다.
:::

:::english
Let $e_n$ be the element of $\mathbf{L}^2(\mathbb{R}; \mathbb{C})$ given by the Hermite function $\eta_n$, $c_n(u) = \langle u, e_n \rangle$, $\mathcal{X} = \{u \in \mathbf{H}^1 : xu \in \mathbf{L}^2\}$, $\mathcal{D} = \{u \in \mathbf{H}^2 : x^2u \in \mathbf{L}^2\}$ and $Au = \frac12(-\mathsf{D}\mathsf{D}u + x^2u)$ on $\mathcal{D}$. The ladder operators are $\mathsf{a} = (x + \mathsf{D})/\sqrt2$ and $\mathsf{a}^* = (x - \mathsf{D})/\sqrt2$.

1. (**Ladder**) On $\mathcal{S}(\mathbb{R})$, $\mathsf{a}\mathsf{a}^* - \mathsf{a}^*\mathsf{a} = 1$ and $A = \mathsf{a}^*\mathsf{a} + \frac12$; $\mathsf{a}\eta_n = \sqrt n\,\eta_{n-1}$, $\mathsf{a}^*\eta_n = \sqrt{n + 1}\,\eta_{n+1}$.
2. (**Energy levels**) $\{e_n\}$ is an orthonormal basis, $Ae_n = (n + \frac12)e_n$, and there are no other eigenvalues or eigenvectors.
3. (**Domains and energy**) $u \in \mathcal{X}$ iff $\sum n|c_n(u)|^2 < \infty$, and the energy form is $\sum(n + \frac12)c_n(v)\overline{c_n(u)}$; the energy is at least $\frac12\lVert u \rVert^2$ with equality exactly for multiples of $e_0$. $u \in \mathcal{D}$ iff $\sum n^2|c_n(u)|^2 < \infty$, and then $\lVert x^2u \rVert \le 3\lVert Au \rVert$, $\lVert \mathsf{D}\mathsf{D}u \rVert \le 5\lVert Au \rVert$.
4. (**Time evolution**) $A$ with domain $\mathcal{D}$ generates exactly one unitary group, $U(t)u = \sum e^{-i(n + \frac12)t}c_n(u)e_n$, and $U(2\pi) = -1$.
5. (**Frequency $\omega$**) The dilation $S_\omega$ carries $\omega A$ to $A_\omega = \frac12(-\mathsf{D}\mathsf{D} + \omega^2x^2)$; the levels are $\omega(n + \frac12)$.
6. (**Several variables**) Products of Hermite functions form an orthonormal basis of $\mathbf{L}^2(\mathbb{R}^d; \mathbb{C})$ and diagonalise $\frac12(-\operatorname{lap} + \lVert x \rVert^2)$; the levels are $N + \frac d2$ with multiplicity $\binom{N + d - 1}{d - 1}$.
7. (**Classically forbidden region**) In the ground state the particle is found in $|x| > 1$ with probability $\frac{2}{\sqrt\pi}\int_1^\infty e^{-x^2}dx \approx 0.1573$.
:::

## 직관

용수철에 매인 구슬은 어떤 에너지로도 흔들릴 수 있고, 가만히 멈추어 있을 수도 있습니다. 양자역학의 구슬은 그렇지 않습니다. 에너지는 $\frac12, \frac32, \frac52, \dots$뿐이고 가장 낮은 값도 $0$이 아닙니다.

가장 낮은 값이 양수인 까닭은 불확정성입니다. 에너지는 $\frac12(\lVert \mathsf{D}u \rVert^2 + \lVert xu \rVert^2)$입니다. 뒤의 것을 줄이려고 입자를 가운데에 모으면 파동이 가팔라져 앞의 것이 커집니다. 두 비용이 꼭 맞게 균형을 이루는 모양이 가우스 함수입니다.

간격이 모두 같은 까닭은 사다리입니다. $x^2 - \partial^2$을 마치 수의 식처럼 $(x - \partial)(x + \partial)$로 나누면 꼭 맞지는 않고 $1$이 남습니다. 이 $1$ 때문에 $\mathsf{a}^*$를 한 번 쓸 때마다 에너지가 정확히 $1$씩 올라가고 $\mathsf{a}$를 쓰면 $1$씩 내려갑니다. 내려가기를 끝없이 할 수는 없으므로 $\mathsf{a}$가 $0$으로 만드는 상태가 맨 아래에 있습니다.

빛이나 소리의 진동 하나하나가 이 모형으로 설명됩니다. 그때 에너지의 한 계단이 입자 하나에 해당합니다.

## 증명

:::idea
에르미트 함수 사이의 점화식이 곧 사다리이다. 완비성은 에르미트 함수의 전개에서 오고, 정의역은 계수의 크기로 읽는다.
:::

:::hint
(3)에서 $u$가 $\mathcal{D}$의 원소이면 $\langle Au, e_n \rangle$을 부분적분하여 $(n + \frac12)c_n(u)$를 얻는다. 거꾸로는 유한한 합에서 어림을 얻고 닫혀 있음을 쓴다.
:::

:::hint
(6)의 완비성은 콤팩트한 받침을 갖는 함수를 다항식과 한 변수 함수의 곱으로 고르게 어림하여 얻는다.
:::

:::proof
**1의 증명.** $(xf)' = f + xf'$이므로 $2\mathsf{a}\mathsf{a}^*f = x^2f - xf' + (xf)' - f'' = x^2f + f - f''$이고 $2\mathsf{a}^*\mathsf{a}f = x^2f + xf' - (xf)' - f'' = x^2f - f - f''$이다. 빼면 첫째 식, 둘째 것을 옮겨 적으면 둘째 식이다. 마지막 두 식은 에르미트 함수의 (2)의 두 식을 더하고 뺀 것이다.

**2의 증명.** [[hermite-functions|에르미트 함수]]의 (1)에 의해 $\{e_n\}$은 정규직교이다. $f \in C_c^\infty(\mathbb{R}; \mathbb{C})$의 실수부와 허수부에 그 항목의 (5)를 쓰면 $Jf$는 $e_n$들의 일차결합으로 얼마든지 가깝게 어림된다. 이런 $Jf$는 $\mathbf{L}^2$에서 조밀하므로(복소수값 𝐋² 과 소볼레프 공간의 (5)의 (ii)) $\{e_n\}$은 정규직교 기저이다. $\eta_n$은 급감소함수이므로 $e_n \in \mathcal{D}$이고, 에르미트 함수의 (3)에 의해 $Ae_n = (n + \frac12)e_n$이다. 나머지는 (3)을 증명한 뒤에 보인다.

**3의 (i)의 증명.** $u \in \mathcal{X}$라 하자. $xe_n$, $\mathsf{D}e_n$은 $\mathbf{L}^2$에 있고, 유계가 아닌 함수를 𝐋² 에서 곱하기의 (3)의 (iii)과 부분적분에 의해
$$
\begin{aligned}
\langle \mathsf{a}u, e_n \rangle &= \tfrac{1}{\sqrt2}\langle u, xe_n - \mathsf{D}e_n \rangle \\
&= \sqrt{n + 1}\,c_{n+1}(u), \\
\langle \mathsf{a}^*u, e_n \rangle &= \tfrac{1}{\sqrt2}\langle u, xe_n + \mathsf{D}e_n \rangle \\
&= \sqrt n\,c_{n-1}(u)
\end{aligned}
$$
이다($n = 0$이면 뒤의 것은 $0$이다). 정규직교 기저의 성질에서 $u, v \in \mathcal{X}$이면
$$
\begin{aligned}
\langle \mathsf{a}v, \mathsf{a}u \rangle &= \sum_n n\,c_n(v)\overline{c_n(u)}, \\
\langle \mathsf{a}^*v, \mathsf{a}^*u \rangle &= \sum_n(n + 1)c_n(v)\overline{c_n(u)}
\end{aligned}
$$
이고 두 급수는 절대수렴한다. $\langle \mathsf{a}v, \mathsf{a}u \rangle + \langle \mathsf{a}^*v, \mathsf{a}^*u \rangle = \langle xv, xu \rangle + \langle \mathsf{D}v, \mathsf{D}u \rangle$이므로 둘을 더하면 적은 식이다. $v = u$로 놓으면 $\sum n|c_n(u)|^2 < \infty$이고 부등식이 나온다. 등호는 $n \ge 1$인 모든 $c_n(u)$가 $0$일 때이다.

거꾸로 $\sum n|c_n(u)|^2 < \infty$라 하고 $u_M = \sum_{n \le M}c_n(u)e_n$이라 하자. 방금 얻은 식을 $u_M - u_{M'}$에 쓰면 $(xu_M)$과 $(\mathsf{D}u_M)$은 코시 수열이다. $u_M$은 $u$로 수렴하므로, 곱셈이 닫혀 있다는 것(유계가 아닌 함수를 𝐋² 에서 곱하기의 (3)의 (ii))과 $\mathbf{H}^1$의 완비성에서 $xu \in \mathbf{L}^2$, $u \in \mathbf{H}^1$이다.

**3의 (ii)의 증명.** $u \in \mathcal{D}$라 하자. 같은 방법으로 두 번 옮기면 $\langle Au, e_n \rangle = \langle u, Ae_n \rangle = (n + \frac12)c_n(u)$이다. $Au \in \mathbf{L}^2$이므로 $\sum(n + \frac12)^2|c_n(u)|^2 = \lVert Au \rVert^2 < \infty$이다.

거꾸로 $\sum n^2|c_n(u)|^2 < \infty$라 하고 $u_M$을 위와 같이 잡자. $x = \frac{1}{\sqrt2}(\mathsf{a} + \mathsf{a}^*)$이므로
$$
\begin{aligned}
x^2\eta_n &= \tfrac12\sqrt{(n + 1)(n + 2)}\,\eta_{n+2} \\
&\quad + \tfrac12(2n + 1)\eta_n \\
&\quad + \tfrac12\sqrt{n(n - 1)}\,\eta_{n-2}
\end{aligned}
$$
이다. 세 계수는 차례로 $\frac32(n + \frac12)$, $n + \frac12$, $\frac12(n + \frac12)$ 이하이고, 저마다 번호를 옮기기만 하므로 유한한 합 $w = \sum_{n \le M}b_ne_n$에서
$$
\begin{aligned}
\lVert x^2w \rVert &\le \bigl(\tfrac32 + 1 + \tfrac12\bigr)\lVert Aw \rVert \\
&= 3\lVert Aw \rVert
\end{aligned}
$$
이다. $\mathsf{D}\mathsf{D}w = x^2w - 2Aw$이므로 $\lVert \mathsf{D}\mathsf{D}w \rVert \le 5\lVert Aw \rVert$이다. 따라서 $(x^2u_M)$과 $(\mathsf{D}\mathsf{D}u_M)$은 코시 수열이다. 극한을 $f$라 하면 $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$에서 $\langle u, J\varphi'' \rangle = \lim\langle \mathsf{D}\mathsf{D}u_M, J\varphi \rangle = \langle f, J\varphi \rangle$이므로 $u \in \mathbf{H}^2$이고 $\mathsf{D}\mathsf{D}u = f$이다(푸리에 변환으로 적는 소볼레프 공간의 (2)의 (iii)). 앞에서처럼 $x^2u \in \mathbf{L}^2$이다. 곧 $u \in \mathcal{D}$이고 두 어림은 극한에서도 성립한다.

**2의 나머지.** $Au = \lambda u$이면 모든 $n$에서 $(n + \frac12 - \lambda)c_n(u) = 0$이다. $u \ne 0$이므로 어떤 $n$에서 $c_n(u) \ne 0$이고 $\lambda = n + \frac12$이며, 다른 계수는 모두 $0$이다.

**4의 증명.** [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (6)의 (iii)을 $\lambda(e_n) = n + \frac12$로 쓰면 적은 $U$가 유니터리 군이고, 그 생성작용소의 정의역과 값은 (3)의 (ii)에 의해 $\mathcal{D}$와 $A$이다. 하나뿐이라는 것은 그 항목의 (4)이다. $e^{-2\pi i(n + \frac12)} = -1$이다.

**5의 증명.** $S_\omega$는 [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 늘이기 $\delta_\lambda$($\lambda = \omega^{-1/2}$)에 $\omega^{1/4}$을 곱한 것이고, 변수를 바꾸면 노름을 보존한다. $u \in \mathbf{H}^2$이면 그 항목의 (4)와 (3)의 (i)에 의해 $\mathsf{D}\mathsf{D}S_\omega u = \omega S_\omega\mathsf{D}\mathsf{D}u$이고, $x^2u \in \mathbf{L}^2$이면 $\omega^2x^2S_\omega u = \omega S_\omega(x^2u)$이다. 역 $S_{1/\omega}$도 같은 꼴이므로 $S_\omega\mathcal{D} = \mathcal{D}$이고 $A_\omega S_\omega = \omega S_\omega A$이다.

**6의 증명.** 정규직교인 것은 반복적분으로 나온다. 일차결합이 조밀함을 보이자. $M$을 $J\eta_\alpha$들의 일차결합 전체의 폐포라 하자. $\varphi_1, \dots, \varphi_d \in C_c^\infty(\mathbb{R}; \mathbb{C})$이면, $\mathbf{L}^2(\mathbb{R})$에서 $J\varphi_j$를 $e_n$들의 유한한 일차결합으로 어림하여 인수를 하나씩 바꾸면 $J(\varphi_1(x_1)\cdots\varphi_d(x_d)) \in M$이다. 곱의 노름은 노름의 곱이기 때문이다.

$f \in C_c^\infty(\mathbb{R}^d; \mathbb{C})$가 $[-R, R]^d$ 밖에서 $0$이라 하자. [[smooth-bump-functions|매끄러운 잘라내기]]로 $0 \le \chi \le 1$이고 $[-R, R]$에서 $1$, $[-R - 1, R + 1]$ 밖에서 $0$인 $\chi \in C_c^\infty(\mathbb{R})$을 잡고 $K = [-R - 1, R + 1]^d$이라 하자. [[stone-weierstrass-theorem|스톤–바이어슈트라스 정리]]의 (6)의 (i)에 의해 양수 $\varepsilon$마다 $K$에서 $|f - p| \le \varepsilon$인 다항식 $p$가 있다. $\chi_d(x) = \prod_j\chi(x_j)$라 하면 $f = f\chi_d$이므로 $|f - p\chi_d|$는 $K$에서 $\varepsilon$ 이하이고 밖에서 $0$이다. $J(p\chi_d) \in M$이고 $\lVert Jf - J(p\chi_d) \rVert \le \varepsilon(2R + 2)^{d/2}$이므로 $Jf \in M$이다. 이런 $Jf$는 조밀하므로 $M = \mathbf{L}^2(\mathbb{R}^d; \mathbb{C})$이다.

정의역은 변수마다 (3)의 (ii)의 증명을 되풀이한다. $u \in \mathbf{H}^2$이고 $\lVert x \rVert^2u \in \mathbf{L}^2$이면 $\langle \frac12(-\operatorname{lap}u + \lVert x \rVert^2u), J\eta_\alpha \rangle = (|\alpha| + \frac d2)\langle u, J\eta_\alpha \rangle$이므로 급수가 수렴하고 적은 식이 성립한다. 거꾸로 급수가 수렴하면, 유한한 합 $w$에서 $\lVert x_j^2w \rVert$와 $\lVert \mathsf{D}_j\mathsf{D}_jw \rVert$는 $\frac12(-\operatorname{lap}w + \lVert x \rVert^2w)$의 노름의 $3$배와 $5$배 이하이다. 계수 $\alpha_j + \frac12$이 $|\alpha| + \frac d2$ 이하이기 때문이다. 나머지는 같다. $|\alpha| = N$인 $\alpha$의 수는 $\binom{N + d - 1}{d - 1}$이다.

**7의 증명.** $\eta_0(x)^2 = \pi^{-1/2}e^{-x^2}$이고, $\frac12x^2 > \frac12$인 것은 정확히 $|x| > 1$일 때이다.
:::

:::remark[다른 에너지에서는 어떻게 됩니까?]
$-\psi'' + x^2\psi = 2E\psi$는 $E$가 무엇이든 해를 둘 갖습니다. (2)는 $E$가 $n + \frac12$이 아니면 그 해 가운데 $\mathcal{D}$의 원소가 되는 것이 없다는 말입니다. 급수로 푸는 책에서는 "급수가 끊어지지 않으면 멀리서 $e^{x^2/2}$처럼 커진다"는 것으로 같은 결론을 얻습니다. 여기서는 해의 모양을 보지 않고 완비성만 썼습니다.
:::

## 예시와 반례

:::example[두 준위를 겹치면 흔들립니다]
처음 상태가 $\frac{1}{\sqrt2}(\eta_0 + \eta_1)$이면 시각 $t$의 확률밀도는
$$
\begin{aligned}
&\tfrac12\bigl(\eta_0(x)^2 + \eta_1(x)^2\bigr) \\
&\quad + \eta_0(x)\eta_1(x)\cos t
\end{aligned}
$$
입니다. $\int x\eta_0\eta_1 = \frac{1}{\sqrt2}$이므로 자리의 평균은 $\frac{\cos t}{\sqrt2}$입니다. 고전역학의 구슬과 같은 주기 $2\pi$로 오갑니다. 한 준위만 있으면 확률밀도는 조금도 움직이지 않습니다.
:::

:::example[삼차원의 준위]
$d = 3$이면 준위는 $\frac32, \frac52, \frac72, \frac92, \dots$이고 중복도는 차례로 $1, 3, 6, 10, \dots$입니다. 둘째 준위의 고유함수는 $x_1e^{-\lVert x \rVert^2/2}$, $x_2e^{-\lVert x \rVert^2/2}$, $x_3e^{-\lVert x \rVert^2/2}$의 일차결합입니다.
:::

:::counterexample[모든 상태에 유한한 에너지가 있는 것은 아닙니다]
$|x| \le 1$에서 $\frac{1}{\sqrt2}$, 그 밖에서 $0$인 함수는 노름이 $1$인 상태를 주고, (4)의 $U(t)u$도 잘 정해집니다. 그러나 이 상태는 $\mathbf{H}^1$의 원소가 아니므로 (3)에 의해 $\sum n|c_n(u)|^2 = \infty$입니다. 에너지를 재면 평균이 유한하지 않습니다.
:::

:::counterexample[용수철이 밀어내면]
퍼텐셜이 $-\frac12x^2$이면 (3)의 부등식에 해당하는 것이 없습니다. $\eta_0(x - a)$의 에너지는
$$
\frac14 - \frac12\Bigl(a^2 + \frac12\Bigr) = -\frac{a^2}{2}
$$
이므로 아래로 한없이 내려갑니다.
:::

## 확인 질문

:::check[(4)에서 $U(2\pi) = -1$인데 왜 주기가 $2\pi$라고 합니까?]
상태 전체에 $-1$을 곱해도 확률밀도 $|u|^2$과 모든 내적의 절댓값은 그대로입니다. 재어서 알 수 있는 것은 $2\pi$마다 되풀이됩니다. 벡터 $U(t)u$ 자체는 늘 $4\pi$ 뒤에 처음 상태로 돌아오고, $u = e_0$처럼 그보다 일찍 돌아오지 않는 것도 있습니다.
:::

:::check[내림 작용소를 $e_3$에 네 번 쓰면 무엇이 됩니까?]
$\mathsf{a}e_3 = \sqrt3e_2$, $\mathsf{a}e_2 = \sqrt2e_1$, $\mathsf{a}e_1 = e_0$이므로 세 번 쓰면 $\sqrt6e_0$이고, $\mathsf{a}e_0 = 0$이므로 네 번 쓰면 $0$입니다. 맨 아래 칸보다 낮은 에너지가 없다는 것과 맞습니다.
:::
