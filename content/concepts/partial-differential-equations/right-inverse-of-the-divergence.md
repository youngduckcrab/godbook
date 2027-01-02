---
title: 발산의 오른쪽 역
title_en: A Right Inverse of the Divergence
aliases: [보고브스키 작용소, 발산 방정식 div v = f 의 풀이, Bogovskii operator, Bogovskiĭ's formula]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "35F15", "42B10"]
level: grad
summary: "공의 모든 점에 대해 별 모양인 유계 열린집합에서, 평균이 0 인 f 를 발산으로 가지면서 경계에서 0 인 벡터장을 적분의 식으로 만든다. 그 도함수의 크기가 f 의 크기의 상수배 이하라는 것을 푸리에 변환으로 증명한다."
requires: [open-set-in-metric-space, star-shaped-open-set-in-rn, open-ball, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, weak-derivative, sobolev-space-h1-zero, solenoidal-spaces, vector-fields-and-forms, smooth-bump-functions, norm-in-inner-product-space, parameter-integrals-over-open-sets, complex-valued-integrals-over-open-sets, change-of-variables-on-open-sets, mollification-in-l2, fourier-transform-on-rn, fourier-transform-and-derivatives-on-rn, rapidly-decreasing-functions-on-rn, plancherel-formula-on-rn, volume-of-the-n-ball, poincare-friedrichs-inequality, extension-from-a-dense-subspace, weak-derivatives-of-classical-functions]
proof: full
sources:
  - ref: duran-bogovskii-right-inverse
    loc: "식 (1.3) (p.2), 2절의 Lemma 2.1 (p.4), Lemma 2.2 (p.5), Lemma 2.3 (pp.5–6), Lemma 2.4 (p.6), Theorem 2.1 (p.7), 3절 첫머리의 직사각형의 예 (p.7)"
    checked: original
    note: "출처의 식 (1.3) 은 이 항목의 둘째 적분의 꼴을 t 의 모든 값에서 쓴 것이다. 출처는 도함수를 특이적분으로 적고 t 의 구간을 1/2 에서 나누어 어림한다(Lemma 2.1 과 2.4). 이 항목은 t 가 작은 쪽의 변수를 바꾸어 적어 특이적분을 쓰지 않고, 벡터장 자체를 푸리에 변환한다. t 가 작은 쪽의 어림은 Lemma 2.3 과 2.4 의 방법이다. 상수의 꼴은 출처와 다르다. 예시 '가늘고 긴 영역에서는 상수가 커진다'는 출처의 직사각형의 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $v \in \mathbb{R}^n$의 [[norm-in-inner-product-space|노름]]은 $|v|$로 쓴다. $\Omega \subset \mathbb{R}^n$은 유계 [[open-set-in-metric-space|열린집합]], $B$는 [[open-ball|열린 공]]이고, $\Omega$는 $B$의 모든 점에 대해 [[star-shaped-open-set-in-rn|별 모양]]이라 하자. 곧 $B \subseteq \Omega$이고, $y \in \Omega$, $z \in B$, $0 \le t \le 1$이면 $(1 - t)y + tz \in \Omega$이다. 이것을 $\Omega$가 **공 $B$에 대해 별 모양**이라고 말한다. 실수 $L > 0$은 $\Omega \subseteq \{x : |x| \le L\}$을 만족한다.

$C_c^\infty$와 $\lVert f \rVert_\Omega$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이고, $\mathbf{H}^1_0(\Omega)^n$의 원소의 $\operatorname{div} v$와 $\lVert \mathsf{D}v \rVert$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이다(그 식은 모든 $n$에서 뜻이 있다). 매끄러운 벡터장의 $\operatorname{div}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

$\int_B\varrho = 1$인 $\varrho \in C_c^\infty(B)$를 하나 정한다. [[smooth-bump-functions|범프 함수]]를 그 적분으로 나누면 이런 함수를 얻는다. $C_c^\infty(\Omega)$의 원소와 $\varrho$는 $\mathbb{R}^n$까지 $0$으로 늘여 쓴다. $f \in C_c^\infty(\Omega)$와 $x \in \mathbb{R}^n$, $1 \le k \le n$에 대하여
$$
\begin{aligned}
&(Tf)_k(x) \\
&\ = \int_0^{1/2}\int_{\mathbb{R}^n} f\Bigl(\frac{x - tz}{1 - t}\Bigr)\varrho(z) \\
&\qquad\quad \cdot \frac{z_k - x_k}{(1 - t)^{n+1}}\,dz\,dt \\
&\quad + \int_{1/2}^1\int_{\mathbb{R}^n} f(y)\,\varrho\Bigl(\frac{x - (1 - t)y}{t}\Bigr) \\
&\qquad\quad \cdot \frac{x_k - y_k}{t^{n+1}}\,dy\,dt
\end{aligned}
$$
로 벡터장 $Tf = ((Tf)_1, \dots, (Tf)_n)$을 정한다. 다음이 성립한다.

1. (매끄러움과 받침) $T$는 선형이고, $f \in C_c^\infty(\Omega)$이면 $Tf$의 성분은 $C_c^\infty(\Omega)$의 원소를 $0$으로 늘인 것이다.
2. (발산) $f \in C_c^\infty(\Omega)$이면
   $$
   \operatorname{div}(Tf) = f - \Bigl(\int_\Omega f\Bigr)\varrho
   $$
   이다.
3. (크기) $n$, $\varrho$, $L$만으로 정해지는 실수 $C$가 있어 모든 $f \in C_c^\infty(\Omega)$에서
   $$
   \begin{aligned}
   &\sum_{k=1}^{n}\sum_{j=1}^{n}\int_\Omega\bigl(\partial_j(Tf)_k\bigr)^2 \\
   &\quad \le C^2\int_\Omega f^2
   \end{aligned}
   $$
   이다.
4. ($\mathbf{L}^2$까지의 연장) 모든 $f \in C_c^\infty(\Omega)$에서 $\overline{T}J_\Omega f = J_\Omega Tf$인 연속 선형사상 $\overline{T} : \mathbf{L}^2(\Omega) \to \mathbf{H}^1_0(\Omega)^n$이 정확히 하나 있다. 모든 $u \in \mathbf{L}^2(\Omega)$에서
   $$
   \begin{gathered}
   \operatorname{div}\overline{T}u = u - \langle u, J_\Omega1 \rangle\,J_\Omega\varrho, \\
   \lVert \mathsf{D}\overline{T}u \rVert \le C\lVert u \rVert
   \end{gathered}
   $$
   이다. 특히 $\langle u, J_\Omega1 \rangle = 0$이면 $\operatorname{div}\overline{T}u = u$이다.
5. (크기를 바꾸기) $s > 0$, $b \in \mathbb{R}^n$이고 $\Omega' = \{sx + b : x \in \Omega\}$라 하자. $f \in C_c^\infty(\Omega')$에 대하여 $g(x) = f(sx + b)$로 두고
   $$
   (T'f)(x) = s\,(Tg)\Bigl(\frac{x - b}{s}\Bigr)
   $$
   로 정하면, $T'$은 $\Omega$를 $\Omega'$으로, $\varrho$를 값이 $s^{-n}\varrho((x - b)/s)$인 함수로 바꾼 (1), (2), (4)를 만족하고, (3)과 (4)의 부등식을 $T$와 같은 $C$로 만족한다. 따라서 모든 열린 공에서, 평균이 $0$인 $u$에 대하여 $\operatorname{div} v = u$이고 $\lVert \mathsf{D}v \rVert \le C_n\lVert u \rVert$인 $v \in \mathbf{H}^1_0$을 주는 선형사상이 $n$만으로 정해지는 상수 $C_n$으로 있다.

이 $\varrho$는 정해 둔 함수 하나이고, [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 핵 $\varrho_\varepsilon$과 글자만 같다.
:::

:::english
Let $n$ be a natural number, $\Omega \subset \mathbb{R}^n$ a bounded open set and $B$ an open ball such that $\Omega$ is star-shaped with respect to every point of $B$: $B \subseteq \Omega$, and $(1 - t)y + tz \in \Omega$ for $y \in \Omega$, $z \in B$, $0 \le t \le 1$. We say that $\Omega$ is star-shaped with respect to the ball $B$. Let $\Omega \subseteq \{|x| \le L\}$. Fix $\varrho \in C_c^\infty(B)$ with $\int_B\varrho = 1$, and extend test functions by $0$. For $f \in C_c^\infty(\Omega)$ define the vector field $Tf$ by
$$
\begin{aligned}
&(Tf)_k(x) \\
&\ = \int_0^{1/2}\int_{\mathbb{R}^n} f\Bigl(\frac{x - tz}{1 - t}\Bigr)\varrho(z) \\
&\qquad\quad \cdot \frac{z_k - x_k}{(1 - t)^{n+1}}\,dz\,dt \\
&\quad + \int_{1/2}^1\int_{\mathbb{R}^n} f(y)\,\varrho\Bigl(\frac{x - (1 - t)y}{t}\Bigr) \\
&\qquad\quad \cdot \frac{x_k - y_k}{t^{n+1}}\,dy\,dt.
\end{aligned}
$$

1. (Smoothness and support) $T$ is linear, and for $f \in C_c^\infty(\Omega)$ the components of $Tf$ are extensions by $0$ of elements of $C_c^\infty(\Omega)$.
2. (Divergence) $\operatorname{div}(Tf) = f - \bigl(\int_\Omega f\bigr)\varrho$ for $f \in C_c^\infty(\Omega)$.
3. (Size) There is $C$, depending only on $n$, $\varrho$ and $L$, such that $\sum_{k,j}\int_\Omega(\partial_j(Tf)_k)^2 \le C^2\int_\Omega f^2$ for all $f \in C_c^\infty(\Omega)$.
4. (Extension to $\mathbf{L}^2$) There is exactly one continuous linear map $\overline{T} : \mathbf{L}^2(\Omega) \to \mathbf{H}^1_0(\Omega)^n$ with $\overline{T}J_\Omega f = J_\Omega Tf$ for all $f \in C_c^\infty(\Omega)$. For all $u \in \mathbf{L}^2(\Omega)$ we have $\operatorname{div}\overline{T}u = u - \langle u, J_\Omega1 \rangle J_\Omega\varrho$ and $\lVert \mathsf{D}\overline{T}u \rVert \le C\lVert u \rVert$. In particular $\operatorname{div}\overline{T}u = u$ if $\langle u, J_\Omega1 \rangle = 0$.
5. (Scaling) Let $s > 0$, $b \in \mathbb{R}^n$ and $\Omega' = s\Omega + b$. For $f \in C_c^\infty(\Omega')$ put $g(x) = f(sx + b)$ and $(T'f)(x) = s\,(Tg)((x - b)/s)$. Then $T'$ satisfies (1), (2), (4) with $\Omega'$ and the function $s^{-n}\varrho((x - b)/s)$ in place of $\Omega$ and $\varrho$, and the inequalities in (3) and (4) with the same $C$. Hence on every open ball there is a linear map giving, for $u$ with mean $0$, some $v \in \mathbf{H}^1_0$ with $\operatorname{div} v = u$ and $\lVert \mathsf{D}v \rVert \le C_n\lVert u \rVert$, where $C_n$ depends only on $n$.

The fixed function $\varrho$ here shares only its letter with the mollifying kernels $\varrho_\varepsilon$.
:::

## 직관

$f$를 모래의 양이라고 생각해 봅시다. 점 $y$마다 모래가 $f(y)$만큼 있습니다(음수이면 구덩이입니다). 이 모래를 모두 공 $B$ 안으로 옮겨 $\varrho$의 모양으로 쌓으려 합니다. 가장 단순한 방법은 $y$의 모래를 $\varrho(z)$의 비율로 나누어 $z$를 향해 곧은 길로 보내는 것입니다. 점 $x$를 지나가는 모래의 흐름을 모두 더한 것이 $Tf$입니다. 어느 곳에서든 나간 양과 들어온 양의 차가 그곳의 모래의 변화이므로 (2)가 나옵니다. 처음에 모래의 합이 $0$이었다면 $B$에는 아무것도 쌓이지 않고 $\operatorname{div} Tf = f$가 됩니다.

별 모양이라는 가정은 길이 $\Omega$를 벗어나지 않게 합니다. 그래서 $Tf$는 경계 가까이에서 $0$입니다. 방정식 $\operatorname{div} v = f$만 풀려면 $f$의 퍼텐셜의 기울기를 쓰면 되지만, 그 벡터장은 경계에서 $0$이 되지 않습니다. 벽에서 멈춘 채로 발산을 맞추는 것이 이 정리의 어려운 점입니다.

한 점이 아니라 공 전체로 나누어 보내는 것은 (3) 때문입니다. 모래를 한 점으로 모으면 그 점에서 흐름이 무한히 빨라집니다. 목적지를 퍼뜨리면 흐름이 고르게 되고, $f$에서 $\mathsf{D}(Tf)$로 가면서 도함수가 하나 생기는 만큼을 길을 따라 한 적분이 갚아 줍니다.

식을 $t = \frac12$에서 나눈 까닭도 여기에 있습니다. 길의 앞 절반에서는 목적지 $z$로, 뒤 절반에서는 출발점 $y$로 적분하면 나누는 수 $1 - t$나 $t$가 $\frac12$보다 작아지지 않습니다. 두 적분은 $y$의 모래가 $z$로 가다가 시각 $t$에 $x = (1 - t)y + tz$를 지난다는 같은 사실을 서로 다른 변수로 적은 것입니다.

## 증명

:::idea
$x = (1 - t)y + tz$로 변수를 바꾸면 $Tf$와 함수 $g$의 곱의 적분은 $y$, $z$, $t$에 대한 적분이 된다. $g$에 기울기를 넣으면 길을 따른 도함수가 나와 (2)를 얻고, $g$에 지수함수를 넣으면 푸리에 변환의 식을 얻는다. 그 식에서 도함수의 무게 $|\xi|$를 $\varrho$의 변환이 빨리 줄어드는 것으로 갚는다.
:::

:::hint
시험함수 $\varphi$에 대하여 $\varphi((1 - t)y + tz)$를 $t$로 미분해 보세요.
:::

:::hint
$\xi \ne 0$일 때 $|\xi|(1 + t|\xi|)^{-2}$을 $t$로 $0$에서 $\infty$까지 적분하면 $\xi$에 따르지 않는 수가 나옵니다. 코시–슈바르츠 부등식을 이 무게로 써 보세요.
:::

:::hint
$t \le \frac12$에서는 $\eta = (1 - t)\xi$, 그다음에 $s = t/(1 - t)$로 바꾸어 보세요. $t \ge \frac12$에서는 $\varrho$의 변환만으로 충분합니다.
:::

:::proof
**1의 증명.** $K_0$과 $K_1$을 각각 $f$와 $\varrho$가 그 밖에서 $0$인 $\Omega$, $B$의 콤팩트 부분집합이라 하고
$$
\begin{aligned}
K = \{&(1 - t)y + tz : \\
&0 \le t \le 1,\ y \in K_0,\ z \in K_1\}
\end{aligned}
$$
로 둔다. $K$는 콤팩트 집합의 연속인 상이므로 콤팩트이고, 가정에 의해 $\Omega$에 포함된다. 첫째 적분의 피적분함수가 $x$에서 $0$이 아니면 $z \in K_1$이고 $y = (x - tz)/(1 - t) \in K_0$이므로 $x = (1 - t)y + tz \in K$이다. 둘째 적분도 $z = (x - (1 - t)y)/t$로 두면 같다. 그러므로 $Tf$는 $K$ 밖에서 $0$이다.

첫째 적분을 $(0, \frac12) \times \mathbb{R}^n$ 위의 적분으로 보자. 피적분함수와 그것을 $x$로 몇 번이든 편미분한 것은 $(x, t, z)$의 연속함수이고, $z \notin K_1$이면 $0$이며, $1 - t \ge \frac12$이므로 $x$가 유계인 집합을 움직일 때 유계이다. 따라서 $K_1$을 포함하는 상자의 지시함수의 상수배로 국소적으로 지배되고, [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (3)에 의해 적분은 $x$의 매끄러운 함수이다. 둘째 적분도 $y$와 $K_0$으로 같은 말을 하면 된다. $T$가 선형이라는 것은 식에서 나온다.

**옮기는 식.** $g : \mathbb{R}^n \to \mathbb{C}$가 연속이면
$$
\begin{aligned}
&\int_{\mathbb{R}^n}(Tf)_k\,g \\
&\ = \int_0^1\int_{\mathbb{R}^n}\int_{\mathbb{R}^n} f(y)\varrho(z) \\
&\qquad \cdot (z_k - y_k) \\
&\qquad \cdot g((1 - t)y + tz)\,dy\,dz\,dt
\end{aligned}
$$
이다. 이것을 식 (A)라 하자. 첫째 적분에 $g(x)$를 곱한 함수는 $(x, t, z)$의 유계인 연속함수이고 $x \notin K$이거나 $z \notin K_1$이면 $0$이다. 그러므로 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (3)의 (ii)에 의해 적분의 순서를 바꾸어 $x$로 먼저 적분할 수 있다. $t$와 $z$를 고정하고 $x = (1 - t)y + tz$로 두면 $dx = (1 - t)^ndy$이고([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5))
$$
\frac{z_k - x_k}{1 - t} = z_k - y_k
$$
이므로 (A)의 오른쪽 가운데 $0 < t < \frac12$의 부분을 얻는다. 둘째 적분에서는 $y$를 고정하고 $x = (1 - t)y + tz$로 $z$를 새 변수로 하면 $dx = t^ndz$이고 $(x_k - y_k)/t = z_k - y_k$이므로 $\frac12 < t < 1$의 부분을 얻는다.

**2의 증명.** $\varphi \in C_c^\infty(\mathbb{R}^n)$이라 하자. (A)를 $g = \partial_k\varphi$에 쓰고 $k$에 대하여 더하면, 안의 함수는 $f(y)\varrho(z)$에 $\frac{d}{dt}\varphi((1 - t)y + tz)$를 곱한 것이다. $t$로 먼저 적분하면
$$
\begin{aligned}
&\sum_{k=1}^{n}\int_{\mathbb{R}^n}(Tf)_k\,\partial_k\varphi \\
&\ = \int_{\mathbb{R}^n}\int_{\mathbb{R}^n} f(y)\varrho(z) \\
&\qquad\quad \cdot \bigl(\varphi(z) - \varphi(y)\bigr)\,dy\,dz \\
&\ = \Bigl(\int_\Omega f\Bigr)\int_{\mathbb{R}^n}\varrho\varphi - \int_{\mathbb{R}^n} f\varphi
\end{aligned}
$$
이다. 왼쪽은 부분적분에 의해 $-\int\varphi\operatorname{div}(Tf)$이다. $\varphi$는 임의이고 (2)의 두 쪽은 연속이므로, 𝐋² 의 원소를 매끄럽게 하기의 (5)와 열린집합의 𝐋² 공간의 (2)의 (iii)에 의해 (2)가 성립한다.

**3의 증명.** [[fourier-transform-on-rn|푸리에 변환]] $\mathsf{F}$를 쓴다. $f$, $\varrho$와, $y$에서의 값이 $y_kf(y)$인 함수 $y_kf$, 같은 꼴의 $z_k\varrho$는 모두 $C_c^\infty(\mathbb{R}^n)$의 원소이다. (A)를 $g(x) = \exp(-2\pi i\langle x, \xi \rangle)$에 쓰면 $g((1 - t)y + tz)$가 $y$의 함수와 $z$의 함수의 곱이므로
$$
\begin{aligned}
&\mathsf{F}(Tf)_k(\xi) \\
&\ = \int_0^1\mathsf{F}(z_k\varrho)(t\xi)\,\mathsf{F}f((1 - t)\xi)\,dt \\
&\quad - \int_0^1\mathsf{F}\varrho(t\xi) \\
&\qquad\quad \cdot \mathsf{F}(y_kf)((1 - t)\xi)\,dt
\end{aligned}
$$
이다. 이것을 식 (B)라 하자. 이 식에는 콤팩트 집합 밖에서 $0$인 연속함수의 적분만 쓰였다.

[[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (3)에 의해 $n$과 $\varrho$만으로 정해지는 실수 $\Gamma$가 있어, $\gamma$가 $\varrho, z_1\varrho, \dots, z_n\varrho$의 어느 것이든 모든 $\zeta \in \mathbb{R}^n$에서
$$
|\mathsf{F}\gamma(\zeta)| \le \Gamma(1 + |\zeta|)^{-n-2}
$$
이다. (B)의 두 적분을 $t = \frac12$에서 나누면 네 적분이 된다. $(\gamma, h)$가 $(z_k\varrho, f)$이거나 $(\varrho, y_kf)$일 때
$$
\begin{aligned}
I(\xi) &= |\xi|\int_0^{1/2}|\mathsf{F}\gamma(t\xi)| \\
&\qquad\quad \cdot |\mathsf{F}h((1 - t)\xi)|\,dt, \\
I'(\xi) &= |\xi|\int_{1/2}^1|\mathsf{F}\gamma(t\xi)| \\
&\qquad\quad \cdot |\mathsf{F}h((1 - t)\xi)|\,dt
\end{aligned}
$$
로 둔다. $\int|h|^2 \le \int f^2$이거나 $\int|h|^2 \le L^2\int f^2$이다.

*앞 절반.* $\xi \ne 0$이면
$$
\begin{aligned}
&\int_0^{1/2}|\xi||\mathsf{F}\gamma(t\xi)|\,dt \\
&\quad \le \Gamma\int_0^\infty(1 + \sigma)^{-2}\,d\sigma = \Gamma
\end{aligned}
$$
이므로, 코시–슈바르츠 부등식에서
$$
\begin{aligned}
I(\xi)^2 &\le \Gamma\,m(\xi), \\
m(\xi) &= \int_0^{1/2}|\xi||\mathsf{F}\gamma(t\xi)| \\
&\qquad\quad \cdot |\mathsf{F}h((1 - t)\xi)|^2\,dt
\end{aligned}
$$
이다. $\xi = 0$이면 두 쪽 모두 $0$이다. $h \in C_c^\infty(\mathbb{R}^n)$이므로 실수 $C_h$가 있어 $|\mathsf{F}h(\eta)|^2 \le C_h(1 + |\eta|)^{-n-2}$이다. $t \le \frac12$에서 $m$의 피적분함수는 $\Gamma C_h|\xi|(1 + |\xi|/2)^{-n-2}$ 이하이고 이것은 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 (1)에 의해 $\xi$에 대하여 절대적분가능하므로, 적분의 순서를 바꿀 수 있다. $\eta = (1 - t)\xi$로 두면
$$
\begin{aligned}
&\int_{\mathbb{R}^n} m(\xi)\,d\xi \\
&\ = \int_0^{1/2}\int_{\mathbb{R}^n}\frac{|\eta|}{(1 - t)^{n+1}} \\
&\qquad \cdot \Bigl|\mathsf{F}\gamma\Bigl(\frac{t\eta}{1 - t}\Bigr)\Bigr||\mathsf{F}h(\eta)|^2\,d\eta\,dt
\end{aligned}
$$
이다. 이 피적분함수는 $2^{n+1}\Gamma|\eta||\mathsf{F}h(\eta)|^2$ 이하이므로 다시 순서를 바꾼다. $s = t/(1 - t)$로 두면 $ds = (1 - t)^{-2}dt$이고 $(1 - t)^{1-n} \le 2^{n-1}$이므로, $\eta \ne 0$일 때 $t$에 대한 적분은
$$
2^{n-1}\int_0^1|\eta||\mathsf{F}\gamma(s\eta)|\,ds \le 2^{n-1}\Gamma
$$
를 넘지 않는다. [[plancherel-formula-on-rn|ℝⁿ 의 플랑셰렐 공식]]의 (1)에 의해
$$
\begin{aligned}
\int_{\mathbb{R}^n}\Gamma m &\le 2^{n-1}\Gamma^2\int_{\mathbb{R}^n}|\mathsf{F}h|^2 \\
&= 2^{n-1}\Gamma^2\int_{\mathbb{R}^n}|h|^2
\end{aligned}
$$
이다.

*뒤 절반.* $t \ge \frac12$이면 $|\xi||\mathsf{F}\gamma(t\xi)| \le 2\Gamma(1 + |\xi|/2)^{-n-1}$이다. $\kappa_n$을 [[volume-of-the-n-ball|반지름이 1 인 공의 부피]]라 하면 $|\mathsf{F}h| \le \int|h| \le (\kappa_nL^n)^{1/2}(\int|h|^2)^{1/2}$이다. 따라서
$$
\begin{aligned}
I'(\xi)^2 &\le \Gamma^2\kappa_nL^n\int_{\mathbb{R}^n}|h|^2 \\
&\quad \cdot \Bigl(1 + \frac{|\xi|}{2}\Bigr)^{-2n-2}
\end{aligned}
$$
이다. 오른쪽의 함수의 적분은 $|\xi|/2$를 새 변수의 크기로 하고 급감소함수 항목의 (1)을 $q = 2n + 2$에 쓰면 $2^n\bigl(\frac{2n}{n+2}\bigr)^n \le 4^n$ 이하이다.

*모으기.* (B)에서 $|\xi||\mathsf{F}(Tf)_k(\xi)|$는 두 쌍의 $I$와 $I'$의 합 이하이고, 네 수의 합의 제곱은 제곱의 합의 $4$배 이하이므로
$$
\begin{aligned}
&\int_{\mathbb{R}^n}|\xi|^2|\mathsf{F}(Tf)_k(\xi)|^2\,d\xi \\
&\ \le 4(1 + L^2)\Gamma^2 \\
&\qquad \cdot \bigl(2^{n-1} + 4^n\kappa_nL^n\bigr)\int_\Omega f^2
\end{aligned}
$$
이다. $(Tf)_k \in C_c^\infty(\mathbb{R}^n)$이므로 플랑셰렐 공식의 (3)에 의해 $\sum_j\int(\partial_j(Tf)_k)^2$은 왼쪽의 $4\pi^2$배이다. $k$에 대하여 더하면
$$
\begin{aligned}
C^2 &= 16\pi^2n(1 + L^2)\Gamma^2 \\
&\quad \cdot \bigl(2^{n-1} + 4^n\kappa_nL^n\bigr)
\end{aligned}
$$
으로 (3)이 성립한다.

**4의 증명.** $W = \{J_\Omega f : f \in C_c^\infty(\Omega)\}$는 𝐋² 의 원소를 매끄럽게 하기의 (5)에 의해 $\mathbf{L}^2(\Omega)$에서 조밀한 부분공간이고, 연속함수 $f$는 $J_\Omega f$로 정해진다. $J_\Omega f$를 $J_\Omega Tf$로 보내는 사상 $W \to \mathbf{H}^1_0(\Omega)^n$은 (1)에 의해 잘 정해지고 선형이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)과 위에서 보인 부등식 (3), 그리고 $\Omega$가 유계이므로 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (3)에 의해 이 사상은 $\mathbf{H}^1$의 노름에 대하여 유계이다. [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 연장 $\overline{T}$가 정확히 하나 있다. $\operatorname{div}$와 $\lVert \mathsf{D}v \rVert$는 $\mathbf{H}^1_0(\Omega)^n$에서 연속이고 $\langle u, J_\Omega1 \rangle$은 $\mathbf{L}^2(\Omega)$에서 연속이므로, $W$에서 성립하는 (2)와 (3)이 두 식을 준다.

**5의 증명.** $a(x) = sx + b$로 쓴다. $\Omega'$은 공 $a(B)$에 대해 별 모양이고, $g \in C_c^\infty(\Omega)$이므로 $T'f$의 성분은 $C_c^\infty(\Omega')$의 원소이다. 연쇄법칙과 (2)에 의해
$$
\begin{aligned}
&\operatorname{div}(T'f)(x) \\
&\ = (\operatorname{div} Tg)\Bigl(\frac{x - b}{s}\Bigr) \\
&\ = f(x) - s^{-n}\Bigl(\int_{\Omega'} f\Bigr)\varrho\Bigl(\frac{x - b}{s}\Bigr)
\end{aligned}
$$
이다. $\partial_j(T'f)_k(x) = (\partial_j(Tg)_k)((x - b)/s)$이므로 (3)의 왼쪽과 오른쪽의 적분이 모두 $s^n$배가 되어 같은 $C$로 (3)이 성립한다. (4)는 앞과 같이 얻는다. 반지름이 $1$이고 중심이 $0$인 공 $\Omega = B$와 $|x|$만으로 정해지는 $\varrho$ 하나를 $n$마다 정해 두면 모든 공이 이런 $\Omega'$이므로 마지막 말이 나온다.
:::

## 예시와 반례

:::example[한 차원에서는 그냥 적분이다]
$n = 1$이고 $\Omega$가 열린구간이라 합니다. $Tf$는 콤팩트 집합 밖에서 $0$이고 $(Tf)' = f - c\varrho$, $c = \int_\Omega f$이므로
$$
(Tf)(x) = \int_{-\infty}^x\bigl(f(y) - c\varrho(y)\bigr)\,dy
$$
입니다. $c = 0$이면 $f$의 원시함수 가운데 왼쪽 끝에서 $0$인 것이고, 평균이 $0$이라는 조건이 오른쪽 끝에서도 $0$이 되게 합니다.
:::

:::example[가늘고 긴 영역에서는 상수가 커진다]
$\Omega = (-a, a) \times (-\varepsilon, \varepsilon)$이고 $v \in \mathbf{H}^1_0(\Omega)^2$의 발산이 $x_1$이 주는 원소 $J_\Omega x_1$이라 합니다. [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)를 세 번 쓰면
$$
\begin{aligned}
\lVert J_\Omega x_1 \rVert^2 &= \langle \operatorname{div} v, J_\Omega x_1 \rangle \\
&= -\langle v_1, J_\Omega1 \rangle \\
&= \langle \mathsf{D}_2v_1, J_\Omega x_2 \rangle \\
&\le \lVert \mathsf{D}v \rVert\,\lVert J_\Omega x_2 \rVert
\end{aligned}
$$
입니다. $\lVert J_\Omega x_1 \rVert / \lVert J_\Omega x_2 \rVert = a/\varepsilon$이므로 $\lVert \mathsf{D}v \rVert \ge (a/\varepsilon)\lVert J_\Omega x_1 \rVert$입니다. 어떤 방법으로 풀어도 (3)과 같은 부등식의 상수는 $a/\varepsilon$보다 작을 수 없습니다. 긴 관의 왼쪽에서 오른쪽으로 물을 옮기려면 좁은 틈으로 모두 지나가야 하기 때문입니다.
:::

:::counterexample[평균이 0 이 아니면 경계에서 0 인 풀이가 없다]
$v \in \mathbf{H}^1_0(\Omega)^n$이면 공간 𝐇¹₀(Ω) 의 (5)에 의해 $\langle \operatorname{div} v, J_\Omega1 \rangle = 0$입니다. 그래서 $\int_\Omega f \ne 0$이면 $\operatorname{div} v = J_\Omega f$인 $v \in \mathbf{H}^1_0(\Omega)^n$은 없습니다. (2)의 $\varrho$가 붙은 항은 이 남는 양을 한곳에 모아 둔 것입니다.
:::

:::counterexample[오른쪽 역은 하나가 아니다]
$n \ge 2$이면 $\varrho$를 바꿀 때마다 다른 $T$가 나오고, $Tf$에 발산이 $0$인 $C_c^\infty$의 벡터장을 더해도 발산은 같습니다. 이 정리가 주는 것은 여러 풀이 가운데 $f$에 선형으로 따르고 크기가 눌리는 것 하나입니다.
:::

## 확인 질문

:::check[증명에서 Ω 가 한 점이 아니라 공에 대해 별 모양이라는 것은 어디에 쓰였는가?]
$\varrho$의 받침이 공 안에 퍼져 있어야 하고, 그 모든 점 $z$로 가는 길이 $\Omega$ 안에 있어야 (1)의 받침 $K$가 $\Omega$에 포함됩니다. $\varrho$가 매끄러운 함수라는 것은 $\mathsf{F}\varrho$가 빨리 줄어든다는 부등식에 쓰였고, (3)의 두 어림이 모두 그것에 기댑니다.
:::

:::check[f 가 매끄럽지 않으면 (2)는 어떻게 읽는가?]
(4)로 읽습니다. $u \in \mathbf{L}^2(\Omega)$의 점마다의 값은 없지만 $\overline{T}u$는 $\mathbf{H}^1_0(\Omega)^n$의 원소이고, 약한 도함수로 계산한 발산이 $u - \langle u, J_\Omega1 \rangle J_\Omega\varrho$입니다.
:::
