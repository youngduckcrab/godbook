---
title: 𝐋² 의 푸리에 기저
title_en: The Fourier Basis of 𝐋²
aliases: [삼각함수의 정규직교 기저, 푸리에 급수와 힐베르트 공간, 제곱합가능한 계수, Fourier basis, trigonometric orthonormal basis, Riesz-Fischer theorem for Fourier coefficients]
kind: theorem
field: functional-analysis
msc: ["42A16", "42C05", "46C05"]
level: undergrad
summary: 복소 지수함수를 정규화한 것이 적분 내적의 완비화의 정규직교 기저임을 증명한다. 연속함수에서는 좌표가 푸리에 계수의 상수배이고 파스발 항등식이 푸리에 급수의 파스발 정리와 같은 식이다. 제곱합가능한 모든 계수가 완비화의 원소에서 나온다는 것과, 코사인과 사인의 꼴, 일반 구간의 꼴도 증명한다.
requires: [square-integral-completion, orthonormal-family, orthonormal-basis-of-a-hilbert-space, hilbert-space-with-a-basis-is-l2, hilbert-space, normed-space, lp-space-on-a-set, absolutely-summable-scalar-function, density-of-trigonometric-polynomials, orthogonality-of-complex-exponentials, fourier-coefficients, fourier-partial-sums, integral-inner-product, parseval-theorem, periodic-function, symmetric-finite-sum, trigonometric-polynomial, cosine-and-sine, addition-law-of-complex-exponential, harmonic-series-diverges, integral-of-complex-valued-function, injective-surjective-bijective, orthogonal-decomposition-of-a-hilbert-space]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "1.3.2 Fourier series, Theorem 1.5 (p.14); 2.3 The trigonometric system and Fourier series, (I) Fourier analysis, (II) Fourier synthesis, (III) Plancherel formula (pp.50–52)"
    checked: original
    note: "Theorem 1.5 가 (1)이고, (I)이 (4), (II)가 (3), (III)이 (2)의 파스발 항등식에 해당한다. 출처의 L²[−π, π] 는 르베그 측도로 제곱적분가능한 함수의 공간이다. 출처의 푸리에 계수는 2π 로 나누지 않은 적분이다. Theorem 1.5 의 기저는 e^{int} 에 (2π)^{−1/2} 을 곱한 것이고 (1)과 같다. 2.3절의 (2.3.1)은 분모를 2π 로 인쇄했는데, 그 함수의 제곱을 [−π, π] 에서 적분하면 1 이 아니라 1/(2π) 이다."
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절의 Example 11.8.3 (p.194), 11.8.3소절의 Definition 11.8.7 뒤 문장 (p.197), 11.8.4소절의 첫머리 (p.200), 11.8.6소절 Parseval's theorem, Theorem 11.8.13 (p.204), Exercise 11.8.8 (p.206)"
    checked: original
    note: "[−π, π] 에서 리만 적분가능한 2π-주기함수의 파스발 정리이다. (2)의 파스발 항등식을 2π 로 나눈 식이 이 정리의 셋째 식을 연속함수에 쓴 것이다. 이 정리에서 출처의 내적은 2π 로 나눈 적분이다. p.197 은 나누지 않은 적분에서 (2π)^{−1/2}e^{inx} 가 정규직교라고 적고, p.200 은 적분을 2π 로 나누면 e^{inx} 가 그대로 정규직교가 된다고 적는다. 노름이 1 인 까닭을 묻는 확인 질문이 같은 내용이다. Exercise 11.8.8 은 0 < x < 2π 에서 x 인 함수에 파스발 정리를 써서 제곱의 역수의 합을 구하는 문제로, 예시 '함수 x 의 계수와 제곱의 역수의 합'과 구간만 다르고 발상이 같다. Example 11.8.3 은 값이 1 과 −1 인 계단함수의 푸리에 계수를 구한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{L}^2([a, b], \mathbb{K})$와 $J$는 [[square-integral-completion|적분 내적을 준 연속함수의 공간의 완비화]]의 것이다. 정규직교 집합과 순서 없는 합, 유니터리 사상의 뜻은 [[orthonormal-family|정규직교 집합과 순서 없는 합]], 정규직교 기저는 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 것이다. $\exp(inx)$는 [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]], 푸리에 계수 $\hat{F}(n)$, $a_n(F)$, $b_n(F)$는 [[fourier-coefficients|푸리에 계수]], 적분 내적 $\langle F, G \rangle_2$와 L² 반노름 $\lVert F \rVert_2$는 [[integral-inner-product|적분 내적]]의 것이고, $\sum_{n=-N}^{N}$은 [[symmetric-finite-sum|양쪽 유한 합]]이다.

(1)–(4)에서 $\mathbb{K} = \mathbb{C}$이고 구간은 $[-\pi, \pi]$이다. 정수 $n$마다 $x$에서의 값이 $\exp(inx)$인 함수 $[-\pi, \pi] \to \mathbb{C}$를 $\phi_n$이라 하고
$$
v_n = \frac{1}{\sqrt{2\pi}}\, J \phi_n \in \mathbf{L}^2([-\pi, \pi], \mathbb{C})
$$
으로 둔다. $f \in C([-\pi, \pi], \mathbb{C})$에 대하여 $f$의 $2\pi$-주기적 연장([[periodic-function|주기함수]]의 (4)의 (iii))을 $f^{\sharp}$으로 쓴다. $f^{\sharp}$은 적분가능한 $2\pi$-주기함수이다. $\phi_n$과 $f^{\sharp}$은 이 항목에서만 쓰는 기호이다.

1. (푸리에 기저) $n$을 $v_n$으로 보내는 함수는 단사이고, $\{v_n : n \in \mathbb{Z}\}$는 $\mathbf{L}^2([-\pi, \pi], \mathbb{C})$의 정규직교 기저이다.
2. (푸리에 급수와의 관계) $f, g \in C([-\pi, \pi], \mathbb{C})$이고 $n$이 정수이면
   $$
   \begin{gathered}
   \langle Jf, v_n \rangle = \sqrt{2\pi}\; \widehat{f^{\sharp}}(n), \\
   \langle Jf, Jg \rangle = 2\pi\, \langle f^{\sharp}, g^{\sharp} \rangle_2, \\
   \lVert Jf \rVert = \sqrt{2\pi}\; \lVert f^{\sharp} \rVert_2
   \end{gathered}
   $$
   이다. $Jf$의 파스발 항등식은
   $$
   \int_{-\pi}^{\pi} |f(x)|^2\, dx = 2\pi \sum_{n \in \mathbb{Z}} |\widehat{f^{\sharp}}(n)|^2
   $$
   이고, 이것을 $2\pi$로 나눈 것은 [[parseval-theorem|파스발 정리]]의 (1)을 $f^{\sharp}$에 쓴 식과 같다.
3. (모든 제곱합가능한 계수) $c : \mathbb{Z} \to \mathbb{C}$에 대하여, 모든 정수 $n$에서 $\langle \xi, v_n \rangle = c(n)$인 $\xi \in \mathbf{L}^2([-\pi, \pi], \mathbb{C})$가 있는 것은 정확히 $c \in \ell^2(\mathbb{Z})$일 때이다. 이때 $\xi$는 하나뿐이다.
4. (대칭인 부분합의 수렴) $\xi \in \mathbf{L}^2([-\pi, \pi], \mathbb{C})$이고 $\varepsilon > 0$이면 정수 $N_0 \ge 0$이 있어, $N \ge N_0$인 모든 정수 $N$에서
   $$
   \Bigl\lVert \xi - \sum_{n=-N}^{N} \langle \xi, v_n \rangle v_n \Bigr\rVert < \varepsilon
   $$
   이다. $\xi = Jf$이면 이 합은 $x$에서의 값이 푸리에 급수의 부분합 $s_N(f^{\sharp}; x)$([[fourier-partial-sums|푸리에 급수의 부분합]])인 함수 $[-\pi, \pi] \to \mathbb{C}$의 $J$에 의한 상이다.
5. (실수 꼴) $\mathbb{K} = \mathbb{R}$이라 하자. $k$가 자연수일 때 $x$에서의 값이 $\cos(kx)$, $\sin(kx)$인 실함수 $[-\pi, \pi] \to \mathbb{R}$를 $\kappa_k$, $\sigma_k$라 하면
   $$
   \begin{aligned}
   &\Bigl\{\frac{1}{\sqrt{2\pi}} J1\Bigr\} \cup \Bigl\{\frac{1}{\sqrt{\pi}} J\kappa_k : k \in \mathbb{N}\Bigr\} \\
   &\quad \cup \Bigl\{\frac{1}{\sqrt{\pi}} J\sigma_k : k \in \mathbb{N}\Bigr\}
   \end{aligned}
   $$
   은 $\mathbf{L}^2([-\pi, \pi], \mathbb{R})$의 정규직교 기저이고, 적힌 벡터는 모두 서로 다르다. $f \in C([-\pi, \pi], \mathbb{R})$이고 $\iota \circ f^{\sharp}$의 실수 꼴 푸리에 계수를 실수 $\alpha_k$($k \ge 0$), $\beta_k$($k \ge 1$)로 읽으면, $Jf$의 이 기저에 관한 계수는 차례로 $\sqrt{\frac{\pi}{2}}\, \alpha_0$, $\sqrt{\pi}\, \alpha_k$, $\sqrt{\pi}\, \beta_k$이다. 기호 $\kappa_k$, $\sigma_k$는 이 번호 안에서만 쓴다.
6. (일반 구간) $a < b$가 실수이고 $\ell = b - a$라 하자. $x$에서의 값이
   $$
   \frac{1}{\sqrt{\ell}} \exp\Bigl(\frac{2\pi i n (x - a)}{\ell}\Bigr)
   $$
   인 함수들의 $J$에 의한 상($n \in \mathbb{Z}$)은 $\mathbf{L}^2([a, b], \mathbb{C})$의 정규직교 기저이다. $x$에서의 값이
   $$
   \begin{gathered}
   \frac{1}{\sqrt{\ell}}, \qquad \sqrt{\frac{2}{\ell}} \cos\frac{2\pi k (x - a)}{\ell}, \\
   \sqrt{\frac{2}{\ell}} \sin\frac{2\pi k (x - a)}{\ell}
   \end{gathered}
   $$
   인 함수들의 상($k \in \mathbb{N}$)은 $\mathbf{L}^2([a, b], \mathbb{R})$의 정규직교 기저이다.
:::

:::english
The space $\mathbf{L}^2([a, b], \mathbb{K})$ and $J$ are as in the entry on the completion of the space of continuous functions with the integral inner product. Orthonormal sets, unordered sums and the meaning of unitary maps are as in the entry on orthonormal sets and unordered sums, and orthonormal bases are as in the entry on orthonormal bases of a Hilbert space. The functions $\exp(inx)$ are as in the entry on orthogonality of complex exponentials, the Fourier coefficients $\hat{F}(n)$, $a_n(F)$, $b_n(F)$ are as in the entry on Fourier coefficients, the integral inner product $\langle F, G \rangle_2$ and the L² seminorm $\lVert F \rVert_2$ are as in the entry on the integral inner product, and $\sum_{n=-N}^{N}$ is a symmetric finite sum.

In (1)–(4) we take $\mathbb{K} = \mathbb{C}$ and the interval $[-\pi, \pi]$. For each integer $n$ let $\phi_n$ be the function $[-\pi, \pi] \to \mathbb{C}$ with value $\exp(inx)$ at $x$, and put
$$
v_n = \frac{1}{\sqrt{2\pi}}\, J \phi_n \in \mathbf{L}^2([-\pi, \pi], \mathbb{C}).
$$
For $f \in C([-\pi, \pi], \mathbb{C})$ write $f^{\sharp}$ for the $2\pi$-periodic extension of $f$, as in (4)(iii) of the entry on periodic functions. It is an integrable $2\pi$-periodic function. The symbols $\phi_n$ and $f^{\sharp}$ are used only in this entry.

1. (The Fourier basis) The function sending $n$ to $v_n$ is injective, and $\{v_n : n \in \mathbb{Z}\}$ is an orthonormal basis of $\mathbf{L}^2([-\pi, \pi], \mathbb{C})$.
2. (Relation to Fourier series) If $f, g \in C([-\pi, \pi], \mathbb{C})$ and $n$ is an integer, then
   $$
   \begin{gathered}
   \langle Jf, v_n \rangle = \sqrt{2\pi}\; \widehat{f^{\sharp}}(n), \\
   \langle Jf, Jg \rangle = 2\pi\, \langle f^{\sharp}, g^{\sharp} \rangle_2, \\
   \lVert Jf \rVert = \sqrt{2\pi}\; \lVert f^{\sharp} \rVert_2.
   \end{gathered}
   $$
   Parseval's identity for $Jf$ is
   $$
   \int_{-\pi}^{\pi} |f(x)|^2\, dx = 2\pi \sum_{n \in \mathbb{Z}} |\widehat{f^{\sharp}}(n)|^2,
   $$
   and dividing it by $2\pi$ gives the same equation as (1) of the entry on Parseval's theorem for $f^{\sharp}$.
3. (All square-summable coefficients) Let $c : \mathbb{Z} \to \mathbb{C}$. There is a $\xi \in \mathbf{L}^2([-\pi, \pi], \mathbb{C})$ with $\langle \xi, v_n \rangle = c(n)$ for all integers $n$ exactly when $c \in \ell^2(\mathbb{Z})$. In that case $\xi$ is unique.
4. (Convergence of symmetric partial sums) If $\xi \in \mathbf{L}^2([-\pi, \pi], \mathbb{C})$ and $\varepsilon > 0$, there is an integer $N_0 \ge 0$ such that for all integers $N \ge N_0$
   $$
   \Bigl\lVert \xi - \sum_{n=-N}^{N} \langle \xi, v_n \rangle v_n \Bigr\rVert < \varepsilon.
   $$
   If $\xi = Jf$, this sum is the image under $J$ of the function $[-\pi, \pi] \to \mathbb{C}$ whose value at $x$ is the partial sum $s_N(f^{\sharp}; x)$ of the Fourier series.
5. (Real form) Let $\mathbb{K} = \mathbb{R}$. For a positive integer $k$ let $\kappa_k$, $\sigma_k$ be the real functions $[-\pi, \pi] \to \mathbb{R}$ with values $\cos(kx)$, $\sin(kx)$ at $x$. Then
   $$
   \begin{aligned}
   &\Bigl\{\frac{1}{\sqrt{2\pi}} J1\Bigr\} \cup \Bigl\{\frac{1}{\sqrt{\pi}} J\kappa_k : k \in \mathbb{N}\Bigr\} \\
   &\quad \cup \Bigl\{\frac{1}{\sqrt{\pi}} J\sigma_k : k \in \mathbb{N}\Bigr\}
   \end{aligned}
   $$
   is an orthonormal basis of $\mathbf{L}^2([-\pi, \pi], \mathbb{R})$, and the vectors listed are all distinct. If $f \in C([-\pi, \pi], \mathbb{R})$ and the real-form Fourier coefficients of $\iota \circ f^{\sharp}$ are read as real numbers $\alpha_k$ ($k \ge 0$) and $\beta_k$ ($k \ge 1$), then the coefficients of $Jf$ with respect to this basis are $\sqrt{\frac{\pi}{2}}\, \alpha_0$, $\sqrt{\pi}\, \alpha_k$, $\sqrt{\pi}\, \beta_k$ respectively. The symbols $\kappa_k$, $\sigma_k$ are used only in this item.
6. (General intervals) Let $a < b$ be real numbers and $\ell = b - a$. The images under $J$ of the functions with value
   $$
   \frac{1}{\sqrt{\ell}} \exp\Bigl(\frac{2\pi i n (x - a)}{\ell}\Bigr)
   $$
   at $x$ ($n \in \mathbb{Z}$) form an orthonormal basis of $\mathbf{L}^2([a, b], \mathbb{C})$. The images of the functions with values
   $$
   \begin{gathered}
   \frac{1}{\sqrt{\ell}}, \qquad \sqrt{\frac{2}{\ell}} \cos\frac{2\pi k (x - a)}{\ell}, \\
   \sqrt{\frac{2}{\ell}} \sin\frac{2\pi k (x - a)}{\ell}
   \end{gathered}
   $$
   at $x$ ($k \in \mathbb{N}$) form an orthonormal basis of $\mathbf{L}^2([a, b], \mathbb{R})$.
:::

## 직관

푸리에 급수는 함수를 진동수가 정수인 파동으로 나눕니다. 힐베르트 공간의 눈으로 보면 이것은 좌표를 재는 일입니다. 파동 $\exp(inx)$들은 서로 수직이고, 길이만 $1$로 맞추면 좌표축이 됩니다. 푸리에 계수는 각 축에 내린 그림자이고, 파스발 정리는 좌표로 잰 길이가 원래 길이와 같다는 말입니다.

새로 얻는 것은 (3)입니다. 연속함수나 적분가능한 함수만 가지고는, 제곱합이 유한한 수를 마음대로 적어 놓았을 때 그것을 계수로 갖는 함수가 있는지 알 수 없었습니다. 구멍을 메운 공간 $\mathbf{L}^2([-\pi, \pi])$에서는 언제나 그런 원소가 있습니다. 이 공간의 원소는 제곱합이 유한한 계수의 목록과 하나씩 짝지어집니다.

(4)의 수렴은 차의 제곱의 적분으로 잰 것입니다. 점 $x$를 하나 정해 놓고 부분합이 그 점의 값으로 다가간다는 말이 아닙니다.

## 증명

:::idea
양 끝에서 값이 $0$인 연속함수의 상이 조밀하고, 그런 함수는 주기함수로 이어 붙일 수 있어 삼각다항식으로 고르게 어림된다. 그래서 지수함수의 생성이 조밀하다. 나머지는 정규직교 기저의 일반론이다.
:::

:::hint
$f(-\pi) = f(\pi) = 0$인 연속함수에 삼각다항식의 조밀성의 (2)를 쓰고, 고르게 가까우면 $\mathbf{L}^2$에서도 가깝다는 것을 쓰라.
:::

:::hint
(4)에서는 순서 없는 합의 유한집합 $F_0 \subseteq \mathbb{Z}$를 포함하는 $\{-N, \dots, N\}$을 잡으라.
:::

:::hint
(6)에서는 구간을 옮기는 유니터리 사상이 $v_n$을 무엇으로 보내는지 계산하라. $\exp(-in\pi) = (-1)^n$이다.
:::

:::proof
**(1).** 복소 지수함수의 직교성의 (1)에 의해 $\langle v_m, v_n \rangle = \frac{1}{2\pi} \int_{-\pi}^{\pi} \exp(imx)\, \overline{\exp(inx)}\, dx$는 $m = n$이면 $1$, 아니면 $0$이다. 따라서 $m \ne n$이면 $v_m \ne v_n$이고 $\{v_n\}$은 정규직교 집합이다. $M$을 그 생성의 폐포라 하자. $f \in C([-\pi, \pi], \mathbb{C})$이고 $f(-\pi) = f(\pi) = 0$이면, [[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]의 (2)에 의해 양의 실수 $\varepsilon$마다 $\lVert f - \sum_{n=-N}^{N} c_n \phi_n \rVert_\infty < \varepsilon$인 정수 $N \ge 0$과 복소수 $c_{-N}, \dots, c_N$이 있다. 적분 내적의 완비화 항목의 (1)에 의해 $Jf$와 생성의 원소 $\sum_{n=-N}^{N} c_n J\phi_n$의 거리는 $\sqrt{2\pi}\, \varepsilon$ 이하이므로 $Jf \in M$이다. 그 항목의 (2)의 (ii)에 의해 이런 $Jf$ 전체는 조밀하고 $M$은 닫힌집합이므로 $M$은 전체이다.

**(2).** $f^{\sharp}$과 $f$는 $[-\pi, \pi]$에서 $x = \pi$를 빼면 값이 같다. 그래서 푸리에 계수의 (7)의 (iii)에 의해 $f^{\sharp}$은 적분가능한 $2\pi$-주기함수이고
$$
\begin{aligned}
&\langle Jf, v_n \rangle \\
&\quad = \frac{1}{\sqrt{2\pi}} \int_{-\pi}^{\pi} f(x) \exp(-inx)\, dx \\
&\quad = \frac{2\pi}{\sqrt{2\pi}}\, \widehat{f^{\sharp}}(n)
\end{aligned}
$$
이다. 유한 개의 점에서 값을 바꾸어도 적분은 변하지 않으므로(같은 항목의 (7)의 (i)) $\langle Jf, Jg \rangle = \int_{-\pi}^{\pi} f \overline{g} = 2\pi \langle f^{\sharp}, g^{\sharp} \rangle_2$이고, $g = f$로 두면 노름의 식이 나온다. (1)과 힐베르트 공간의 정규직교 기저의 (1)의 (e)에 의해 $\lVert Jf \rVert^2 = \sum_{n \in \mathbb{Z}} |\langle Jf, v_n \rangle|^2$이고, 여기에 첫 식을 넣으면 적힌 등식이다.

$q(n) = |\widehat{f^{\sharp}}(n)|^2$인 함수 $q : \mathbb{Z} \to \mathbb{R}$는 절대합가능하다. $\varepsilon > 0$마다 유한집합 $F_0$이 있어 $F_0$을 포함하는 유한집합 위의 합이 $\sum_{n \in \mathbb{Z}} q(n)$에 $\varepsilon$보다 가깝고, $F_0 \subseteq \{-N, \dots, N\}$인 $N$에서는 그 유한 합이 $\sum_{n=-N}^{N} q(n) = q(0) + \sum_{k=1}^{N} (q(k) + q(-k))$이다. 따라서 $\sum_{n \in \mathbb{Z}} q(n)$은 파스발 정리의 (1)의 오른쪽과 같은 수이고, 왼쪽은 $\lVert f^{\sharp} \rVert_2^2 = \frac{1}{2\pi} \lVert Jf \rVert^2$이다.

**(3).** 힐베르트 공간의 정규직교 기저의 (3)을, $n$과 $v_n$을 짝짓는 전단사로 번호를 옮겨 쓴 것이다.

**(4).** (1)에 의해 $\xi$는 $\langle \xi, v_n \rangle v_n$의 $\mathbb{Z}$ 위의 순서 없는 합이다. $\varepsilon$에 대한 유한집합 $F_0 \subseteq \mathbb{Z}$를 잡고, $F_0 \subseteq \{-N_0, \dots, N_0\}$인 정수 $N_0 \ge 0$을 잡으면 된다. $\xi = Jf$이면 (2)에 의해 $\langle \xi, v_n \rangle v_n = \widehat{f^{\sharp}}(n)\, J\phi_n$이므로, 합은 $\sum_{n=-N}^{N} \widehat{f^{\sharp}}(n)\, \phi_n$의 상이다. 이 함수의 값이 $s_N(f^{\sharp}; x)$이다.

**(5).** 복소 지수함수의 직교성의 (6)의 (i)에 의해 적힌 벡터들은 서로 직교하고 노름이 $1$이다. 특히 서로 다르다. $M$을 그 생성의 폐포라 하자. $f \in C([-\pi, \pi], \mathbb{R})$이고 $f(-\pi) = f(\pi) = 0$이면 주기함수의 (5)에 의해 $f^{\sharp}$은 연속인 $2\pi$-주기 실함수이다. 삼각다항식의 조밀성의 (3)에 의해 $f$는 $1$, $\kappa_k$, $\sigma_k$의 실수 계수의 일차결합으로 고르게 어림되므로 (1)에서처럼 $Jf \in M$이고 $M$은 전체이다. 계수는
$$
\begin{aligned}
&\frac{1}{\sqrt{2\pi}} \int_{-\pi}^{\pi} f = \frac{\pi \alpha_0}{\sqrt{2\pi}} = \sqrt{\frac{\pi}{2}}\, \alpha_0, \\
&\frac{1}{\sqrt{\pi}} \int_{-\pi}^{\pi} f(x) \cos(kx)\, dx \\
&\quad = \sqrt{\pi}\, \alpha_k
\end{aligned}
$$
이고 사인에서도 같다.

**(6).** $\theta(x) = -\pi + \frac{2\pi}{\ell}(x - a)$라 하고, 적분 내적의 완비화 항목의 (8)에서 $c = -\pi$, $d = \pi$로 둔 전사인 유니터리 사상을 $U$라 하자. $U v_n$은 $x$에서의 값이
$$
\begin{aligned}
&\sqrt{\frac{2\pi}{\ell}} \cdot \frac{1}{\sqrt{2\pi}} \exp(in\theta(x)) \\
&\quad = \frac{(-1)^n}{\sqrt{\ell}} \exp\Bigl(\frac{2\pi i n (x - a)}{\ell}\Bigr)
\end{aligned}
$$
인 함수의 상이다. [[hilbert-space-with-a-basis-is-l2|정규직교 기저가 있는 힐베르트 공간과 제곱합가능한 함수의 공간]]의 (3)에 의해 $\{U v_n\}$은 정규직교 기저이다. 기저의 벡터마다 $1$이나 $-1$을 곱해도 서로 직교하고 노름이 $1$이며 생성이 같으므로 정규직교 기저이다. 실수 꼴에서는 $\cos(k\theta(x)) = (-1)^k \cos\frac{2\pi k(x - a)}{\ell}$이고 사인도 같으므로 (5)에 같은 논법을 쓴다.
:::

## 예시와 반례

:::example[함수 x 의 계수와 제곱의 역수의 합]
$f(x) = x$이면 $n \ne 0$에서 $\widehat{f^{\sharp}}(n) = \frac{(-1)^n i}{n}$이고 $\widehat{f^{\sharp}}(0) = 0$입니다. $\lVert Jf \rVert^2 = \int_{-\pi}^{\pi} x^2\, dx = \frac{2\pi^3}{3}$이므로 (2)의 파스발 항등식은
$$
\frac{2\pi^3}{3} = 2\pi \cdot 2 \sum_{k=1}^{\infty} \frac{1}{k^2}
$$
이고, $\sum_{k=1}^{\infty} \frac{1}{k^2} = \frac{\pi^2}{6}$입니다. $f$는 $f(-\pi) \ne f(\pi)$이지만 $Jf$의 좌표를 재는 데에는 문제가 없습니다.
:::

:::example[연속함수에서 오지 않는 원소]
$n$이 홀수이면 $c(n) = \frac{4}{in\sqrt{2\pi}}$, 짝수이면 $c(n) = 0$이라 합시다. $c \in \ell^2(\mathbb{Z})$이므로 (3)에 의해 $\langle \xi, v_n \rangle = c(n)$인 $\xi$가 있습니다. $\xi = Jf$인 연속함수 $f$는 없습니다. $(-\pi, 0)$에서 $-1$, $[0, \pi)$에서 $1$인 함수의 $2\pi$-주기적 연장을 $F$라 하면 $\hat{F}(n) = \frac{c(n)}{\sqrt{2\pi}}$입니다. $\xi = Jf$라면 $f^{\sharp}$과 $F$의 푸리에 계수가 모두 같으므로 파스발 정리의 (3)에 의해 $\lVert f^{\sharp} - F \rVert_2 = 0$입니다. 그러면 연속함수 $f$는 $(0, \pi)$에서 $1$, $(-\pi, 0)$에서 $-1$이어야 하는데 $0$에서 연속일 수 없습니다.
:::

:::counterexample[사인만 모은 정규직교 집합]
$\mathbf{L}^2([-\pi, \pi], \mathbb{R})$에서 $\frac{1}{\sqrt{\pi}} J\sigma_k$($k \in \mathbb{N}$)만 모으면 정규직교 집합이지만 정규직교 기저가 아닙니다. 여기서 $\sigma_k$는 (5)의 사인입니다. 상수함수의 상 $J1$이 이 모두와 직교하기 때문입니다.
:::

:::counterexample[제곱합가능하지 않은 계수]
$n \ge 1$이면 $c(n) = \frac{1}{\sqrt{n}}$, $n \le 0$이면 $c(n) = 0$이라 합시다. $c(n)$은 $n$이 커지면 $0$으로 가지만 $\sum_{n=1}^{N} |c(n)|^2 = \sum_{n=1}^{N} \frac{1}{n}$은 유계가 아니므로([[harmonic-series-diverges|조화급수의 발산]]), $c$를 계수로 갖는 $\mathbf{L}^2([-\pi, \pi], \mathbb{C})$의 원소는 없습니다.
:::

## 확인 질문

:::check[$\lVert v_n \rVert = 1$인데 푸리에 급수 강의에서는 $\exp(inx)$를 그대로 써도 노름이 $1$이었던 까닭은 무엇인가?]
내적이 다르기 때문입니다. 푸리에 급수 강의의 적분 내적은 $2\pi$로 나눈 평균이고, 여기의 내적은 나누지 않은 적분입니다. 그래서 (2)의 식에 $2\pi$와 $\sqrt{2\pi}$가 나타납니다.
:::

:::check[$\xi \in \mathbf{L}^2([-\pi, \pi], \mathbb{C})$에 대하여 $\langle \xi, v_n \rangle$은 $|n|$이 커질 때 $0$으로 가는가?]
그렇습니다. 계수함수는 $\ell^2(\mathbb{Z})$의 원소이므로, 양의 실수 $r$마다 $|\langle \xi, v_n \rangle| \ge r$인 $n$은 유한 개입니다. 그 개수는 $\frac{\lVert \xi \rVert^2}{r^2}$을 넘지 않습니다.
:::
