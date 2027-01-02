---
title: 파동방정식의 해의 푸리에 표현
title_en: Fourier Representation of Solutions of the Wave Equation
aliases: [파동방정식의 푸리에 적분해, 파동방정식과 푸리에 변환, 급감소하는 초깃값의 파동, Fourier integral solution of the wave equation, Fourier representation of waves]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "42B10", "35C15"]
level: grad
summary: 매끄럽고 멀리서 작은 초깃값에서, 파동방정식의 해를 푸리에 변환에 코사인과 사인을 곱해 되돌린 적분으로 적는다. 이 식이 어느 차원에서나 하나뿐인 해라는 것을 증명하고, 에너지를 초깃값의 변환으로 적어 급감소하는 자료에서도 에너지가 보존된다는 것을 얻는다.
requires: [wave-equation-in-several-dimensions, fourier-transform-on-rn, rapidly-decreasing-functions-on-rn, complex-valued-integrals-over-open-sets, k-times-continuously-differentiable, cosine-and-sine, complex-exponential-function, dalembert-formula, kirchhoff-formula-for-the-wave-equation, derivatives-of-cosine-and-sine, fourier-transform-and-derivatives-on-rn, fourier-inversion-on-rn, finite-propagation-speed-of-waves, bessel-function, bessel-recurrence-relations, mathematical-induction, plancherel-formula-on-rn]
proof: full
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "11.1.3절, 식 (618)–(624) (pp.190–191)"
    checked: original
    note: "출처는 n = 1 에서 변환한 방정식을 풀고 되돌려 달랑베르 공식을 얻는 계산을 적는다. 적분이 뜻을 갖는지는 p.191 에서 따로 묻는다. 출처의 변환은 지수에 2π 가 없다. 식 (619)에는 c²λ²u 앞의 부호가 − 로 적혀 있으나, 그 해로 적은 식 (620)은 부호가 + 인 방정식의 해이다. (1)–(4)의 증명은 이 사이트에서 썼다."
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "1절, 식 (1.6) (p.3)"
    checked: original
    note: "d 차원의 해를 cos(t|∇|)f + |∇|^{−1}sin(t|∇|)g 에 비선형 항의 적분을 더한 꼴로 적는다. 비선형 항이 없을 때 (1)의 식을 푸리에 곱하개의 기호로 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$는 양의 실수이다. 파동방정식 $\partial_t\partial_tu = c^2\operatorname{lap} u$의 $\mathbb{R}^n \times \mathbb{R}$에서의 해와 초깃값, $\operatorname{grad}$는 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이다. 푸리에 변환 $\mathsf{F}$는 [[fourier-transform-on-rn|ℝⁿ 의 푸리에 변환]], 급감소함수의 집합 $\mathcal{S}(\mathbb{R}^n)$은 [[rapidly-decreasing-functions-on-rn|ℝⁿ 의 급감소함수]]의 것이고, 적분과 절대적분가능은 [[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 것이다. [[k-times-continuously-differentiable|k번 연속미분가능]]의 뜻은 복소수값 함수에도 그 항목의 것을 쓴다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], 복소수 $z$에 대한 $e^z$은 [[complex-exponential-function|복소 지수함수]]이다.

**조건 (D).** 실수값 함수 $f, g : \mathbb{R}^n \to \mathbb{R}$의 짝 $(f, g)$가 **조건 (D)를 만족한다**는 것은 정확히 다음 가운데 하나가 성립할 때이다.

- (가) $f$는 $n + 3$번, $g$는 $n + 2$번 연속미분가능하고, 두 함수 모두 어떤 공 밖에서 $0$이다.
- (나) $f, g \in \mathcal{S}(\mathbb{R}^n)$이다.

**주파수마다의 식.** $\xi \in \mathbb{R}^n$, $t \in \mathbb{R}$에 대하여 $\omega(\xi) = 2\pi c\lVert \xi \rVert$로 두고
$$
S(\xi, t) = \begin{cases}
\dfrac{\sin(\omega(\xi)t)}{\omega(\xi)} & (\xi \ne 0), \\[2ex]
t & (\xi = 0)
\end{cases}
$$
로 둔다. $(f, g)$가 조건 (D)를 만족할 때
$$
\begin{aligned}
\hat{u}(\xi, t) &= \mathsf{F}f(\xi)\cos(\omega(\xi)t) \\
&\quad + \mathsf{F}g(\xi)\,S(\xi, t)
\end{aligned}
$$
로 정한다. 아래에서 $(f, g)$는 조건 (D)를 만족한다.

1. (**해의 식**) 모든 $t$에서 $\hat{u}(\cdot, t)$는 연속이고 절대적분가능하다. 적분
   $$
   u(x, t) = \int_{\mathbb{R}^n} \hat{u}(\xi, t)\,e^{2\pi i\langle x, \xi \rangle}\,d\xi
   $$
   로 정한 $u$의 값은 실수이고, $u$는 $\mathbb{R}^n \times \mathbb{R}$에서 초깃값이 $f$, $g$인 파동방정식의 하나뿐인 해이다. (나)이면 $u$는 매끄럽다.
2. (**변환과 에너지**) 모든 $t$에서 $u(\cdot, t)$, $\partial_tu(\cdot, t)$, $\partial_1u(\cdot, t), \dots, \partial_nu(\cdot, t)$는 연속이고 유계이며 절대적분가능하다. $\mathsf{F}(u(\cdot, t)) = \hat{u}(\cdot, t)$, $\mathsf{F}(\partial_tu(\cdot, t)) = \partial_t\hat{u}(\cdot, t)$이고, 에너지
   $$
   \begin{aligned}
   &\mathfrak{E}_u(t) = \int_{\mathbb{R}^n} \Bigl(\frac{1}{2}(\partial_tu)^2 \\
   &\qquad\quad + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2\Bigr)(x, t)\,dx
   \end{aligned}
   $$
   는 모든 $t$에서
   $$
   \begin{aligned}
   &\mathfrak{E}_u(t) = \frac{1}{2}\int_{\mathbb{R}^n} \bigl(\omega(\xi)^2|\mathsf{F}f(\xi)|^2 \\
   &\qquad\qquad\quad + |\mathsf{F}g(\xi)|^2\bigr)\,d\xi
   \end{aligned}
   $$
   이다. 특히 $\mathfrak{E}_u$는 상수함수이다. (나)이면 $u(\cdot, t)$와 $\partial_tu(\cdot, t)$는 $\mathcal{S}(\mathbb{R}^n)$의 원소이다.
3. (**낮은 차수의 어림**) 모든 $t$에서
   $$
   \begin{aligned}
   &\int_{\mathbb{R}^n} u(x, t)^2\,dx \\
   &\quad \le 2\int_{\mathbb{R}^n} f^2 + 2t^2\int_{\mathbb{R}^n} g^2
   \end{aligned}
   $$
   이다.
4. (**다른 공식과의 일치**) $n = 1$이면 $u$는 $f$, $g$의 [[dalembert-formula|달랑베르 식]]이다. $n = 3$이면 $u$는 초깃값 $f$, $g$에 대한 [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 함수이다.
:::

:::english
Let $n$ be a natural number and $c > 0$. Solutions and initial data of the wave equation $\partial_t\partial_tu = c^2\operatorname{lap} u$ on $\mathbb{R}^n \times \mathbb{R}$ are as in the entry on the wave equation in several dimensions.

**Condition (D).** A pair $(f, g)$ of real valued functions on $\mathbb{R}^n$ satisfies condition (D) exactly when one of the following holds: (a) $f$ is $n + 3$ times and $g$ is $n + 2$ times continuously differentiable, and both vanish outside some ball; (b) $f, g \in \mathcal{S}(\mathbb{R}^n)$.

**Formula for each frequency.** Put $\omega(\xi) = 2\pi c\lVert \xi \rVert$, and let $S(\xi, t) = \sin(\omega(\xi)t)/\omega(\xi)$ for $\xi \ne 0$ and $S(0, t) = t$. For $(f, g)$ satisfying (D) define $\hat{u}(\xi, t) = \mathsf{F}f(\xi)\cos(\omega(\xi)t) + \mathsf{F}g(\xi)S(\xi, t)$. Below $(f, g)$ satisfies (D).

1. (**Formula for the solution**) For every $t$ the function $\hat{u}(\cdot, t)$ is continuous and absolutely integrable. The function $u(x, t) = \int \hat{u}(\xi, t)e^{2\pi i\langle x, \xi \rangle}\,d\xi$ is real valued and is the unique solution of the wave equation on $\mathbb{R}^n \times \mathbb{R}$ with initial data $f$, $g$. In case (b) it is smooth.
2. (**Transform and energy**) For every $t$ the functions $u(\cdot, t)$, $\partial_tu(\cdot, t)$ and $\partial_ju(\cdot, t)$ are continuous, bounded and absolutely integrable. Moreover $\mathsf{F}(u(\cdot, t)) = \hat{u}(\cdot, t)$, $\mathsf{F}(\partial_tu(\cdot, t)) = \partial_t\hat{u}(\cdot, t)$, and the energy $\mathfrak{E}_u(t) = \int (\frac12(\partial_tu)^2 + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2)\,dx$ equals $\frac12\int (\omega(\xi)^2|\mathsf{F}f(\xi)|^2 + |\mathsf{F}g(\xi)|^2)\,d\xi$ for every $t$. In particular $\mathfrak{E}_u$ is constant. In case (b), $u(\cdot, t)$ and $\partial_tu(\cdot, t)$ belong to $\mathcal{S}(\mathbb{R}^n)$.
3. (**Lower order estimate**) $\int u(x, t)^2\,dx \le 2\int f^2 + 2t^2\int g^2$ for every $t$.
4. (**Agreement with other formulas**) For $n = 1$, $u$ is given by d'Alembert's formula for $f$, $g$. For $n = 3$, $u$ is the function in Kirchhoff's formula with initial data $f$, $g$.
:::

## 직관

파동방정식에 물결 $e^{2\pi i\langle x, \xi \rangle}$ 하나를 처음 모양으로 주면, 모양은 그대로이고 크기만 $\cos(\omega(\xi)t)$로 떨립니다. 처음 모양과 처음 속도를 물결들의 겹침으로 나누고 물결마다 떨게 한 다음 다시 겹치면 해가 됩니다. 이 식은 공간의 차원을 가리지 않습니다. 차원마다 모양이 달랐던 공식들이 주파수 쪽에서는 한 줄로 적힙니다.

열방정식에서는 $e^{-4\pi^2t\lVert \xi \rVert^2}$이 곱해져 높은 주파수가 곧바로 사라졌습니다. 여기서는 곱해지는 $\cos$의 크기가 $1$ 이하일 뿐 줄어들지 않습니다. 그래서 잔 떨림이 시간이 지나도 지워지지 않고, 시간을 거슬러 풀어도 아무 문제가 없습니다. 식이 해라는 것을 보이려면 높은 주파수가 처음부터 작아야 하므로, 매끄러움을 차원보다 세 번쯤 더 요구합니다.

(2)는 에너지가 보존되는 까닭을 주파수마다 보여 줍니다. 물결 하나하나가 용수철에 매달린 추처럼 떨고, 추마다 에너지가 따로 보존됩니다. 앞에서는 초깃값이 어떤 공 밖에서 $0$일 때만 에너지의 보존을 얻었는데, 이 계산은 멀리까지 퍼져 있는 급감소함수에도 통합니다.

이 식에서 보이지 않는 것도 있습니다. 파동이 속력 $c$보다 빨리 퍼지지 않는다는 것은 적분을 들여다보아도 드러나지 않습니다. 그것은 에너지로 따로 증명한 사실을 씁니다.

## 증명

:::idea
$\partial_t^2\hat{u} = -\omega^2\hat{u}$이고 $-c^2 \cdot 4\pi^2\lVert \xi \rVert^2 = -\omega^2$이므로, 적분 안에서 미분할 수 있으면 해라는 것은 바로 나옵니다. 그 미분을 허락하는 것이 초깃값의 매끄러움입니다. (2)에서는 $u$의 변환이 $\hat{u}$라는 것을 반전 공식을 거꾸로 써서 얻습니다.
:::

:::hint
$|S(\xi, t)|$는 $|t|$ 이하이면서 $\omega(\xi)^{-1}$ 이하입니다. $g$를 $f$보다 한 번 덜 미분해도 되는 까닭이 둘째 어림에 있습니다.
:::

:::hint
급감소하는 자료에서는 $\cos(\omega(\xi)t)$가 $\xi = 0$에서도 매끄러운지 보아야 합니다. $\lVert \xi \rVert$는 매끄럽지 않지만 코사인은 짝함수입니다.
:::

:::proof
$A = \mathsf{F}f$, $B = \mathsf{F}g$로 쓴다. 둘은 연속이다(ℝⁿ 의 푸리에 변환의 (1)).

**$S$의 성질.** $\sigma(0) = 1$, $z \ne 0$에서 $\sigma(z) = \frac{\sin z}{z}$이면 $\sigma : \mathbb{R} \to \mathbb{R}$는 연속이고 $|\sigma| \le 1$이며($\sin$의 $0$에서의 미분계수가 $1$이고 $|\sin z| \le |z|$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]), $S(\xi, t) = t\,\sigma(\omega(\xi)t)$이다. 따라서 $S$는 $\mathbb{R}^n \times \mathbb{R}$에서 연속이고
$$
\begin{gathered}
|S(\xi, t)| \le |t|, \\
|S(\xi, t)| \le \frac{1}{\omega(\xi)}\ (\xi \ne 0)
\end{gathered}
$$
이다. $\xi = 0$까지 포함하여 모든 $\xi$에서 $\partial_tS = \cos(\omega t)$, $\partial_t^2S = -\omega\sin(\omega t) = -\omega^2S$이고, 이 함수들도 연속이다.

**(1).** (가)이면 [[fourier-transform-and-derivatives-on-rn|ℝⁿ 의 푸리에 변환과 미분]]의 (3)에 의해 실수 $C$가 있어
$$
\begin{aligned}
|A(\xi)| &\le C(1 + \lVert \xi \rVert)^{-n-3}, \\
|B(\xi)| &\le C(1 + \lVert \xi \rVert)^{-n-2}
\end{aligned}
$$
이다. (나)이면 $A$, $B$가 급감소하므로(같은 항목의 (4)) 역시 그렇다.

$I = \mathbb{R}$, $m = 2$로 두고 [[fourier-inversion-on-rn|ℝⁿ 의 푸리에 반전 공식]]의 (6)의 (ii)를 $\cos(\omega t)$와 $A$, 그리고 $S$와 $B$에 따로 쓴다. 실수 $t_0$을 고정하고 $|t - t_0| < 1$이라 하자. $\omega \le 2\pi c(1 + \lVert \xi \rVert)$이므로 $r = 0, 1, 2$에서
$$
\begin{aligned}
&(1 + \lVert \xi \rVert)^{2-r}|\partial_t^r\cos(\omega t)| \\
&\quad \le (1 + 2\pi c)^2(1 + \lVert \xi \rVert)^2
\end{aligned}
$$
이다. $\lVert \xi \rVert \le 1$이면 $(1 + \lVert \xi \rVert)|S| \le 2|t|$이고, $\lVert \xi \rVert \ge 1$이면 $(1 + \lVert \xi \rVert)|S| \le \frac{2\lVert \xi \rVert}{2\pi c\lVert \xi \rVert} = \frac{1}{\pi c}$이다. 그러므로 $K = 2(|t_0| + 1) + \frac{1}{\pi c} + 1 + 2\pi c$로 두면 $r = 0, 1, 2$에서
$$
\begin{aligned}
&(1 + \lVert \xi \rVert)^{2-r}|\partial_t^rS(\xi, t)| \\
&\quad \le K(1 + \lVert \xi \rVert)
\end{aligned}
$$
이다. 두 경우 모두 여기에 $|A|$나 $|B|$를 곱한 것은 $(1 + \lVert \xi \rVert)^{-n-1}$의 상수배 이하이고, 이 함수의 적분은 유한하다(급감소함수의 (1)). 따라서 $\hat{u}(\cdot, t)$는 절대적분가능하고, $u$는 두 번 연속미분가능하며 적분 안에서 미분할 수 있다. 그러면
$$
\begin{aligned}
&\partial_t\partial_tu - c^2\operatorname{lap} u \\
&\ = \int_{\mathbb{R}^n} \bigl(\partial_t^2\hat{u} + 4\pi^2c^2\lVert \xi \rVert^2\hat{u}\bigr) \\
&\qquad \cdot e^{2\pi i\langle x, \xi \rangle}\,d\xi = 0
\end{aligned}
$$
이다. (나)이면 $A$와 $B$에 $1 + \lVert \xi \rVert$의 어떤 거듭제곱을 곱해도 유계이고, $|\partial_t^r\cos(\omega t)| \le \omega^r$, $|S| \le |t|$, $r \ge 1$에서 $|\partial_t^rS| \le \omega^{r-1}$이므로, 모든 $m$에서 같은 방법을 쓸 수 있다. 그래서 $u$는 매끄럽다.

$\hat{u}(\cdot, 0) = A$, $\partial_t\hat{u}(\cdot, 0) = B$이고 $f$, $g$는 연속이며 $A$, $B$는 절대적분가능하므로, 반전 공식의 (3)에 의해 $u(x, 0) = f(x)$, $\partial_tu(x, 0) = g(x)$이다.

$f$와 $g$가 실수값이므로 $A(-\xi) = \overline{A(\xi)}$, $B(-\xi) = \overline{B(\xi)}$이다(ℝⁿ 의 푸리에 변환의 (6)). $\omega(-\xi) = \omega(\xi)$이므로 $\hat{u}(-\xi, t) = \overline{\hat{u}(\xi, t)}$이고, $\xi$를 $-\xi$로 바꾸면 $\overline{u(x, t)} = u(x, t)$이다. 곧 $u$는 실수값이다. 초깃값이 같은 해는 하나뿐이다([[finite-propagation-speed-of-waves|파동의 유한한 전파 속도]]의 (2)).

**(2).** $t$를 고정하고 $z = u(\cdot, t)$, $\hat{z} = \hat{u}(\cdot, t)$이거나 $z = \partial_tu(\cdot, t)$, $\hat{z} = \partial_t\hat{u}(\cdot, t)$라 하자. (1)에서 보았듯이 $\hat{z}$는 연속이고 절대적분가능하며 $z(x) = \int \hat{z}(\xi)e^{2\pi i\langle x, \xi \rangle}\,d\xi$, 곧 $\mathsf{F}\hat{z}(y) = z(-y)$이다.

$z$와 $\partial_ju(\cdot, t)$가 절대적분가능하다는 것을 본다. (가)이면 전파 속도의 (4)에 의해 이 함수들은 어떤 공 밖에서 $0$인 연속함수이므로 유계이고 절대적분가능하다. (나)이면 $\hat{z} \in \mathcal{S}(\mathbb{R}^n)$이라는 것을 보이면 된다. 그러면 $z(-y) = \mathsf{F}\hat{z}(y)$이므로 푸리에 변환과 미분의 (4)에 의해 $z \in \mathcal{S}(\mathbb{R}^n)$이고, 급감소함수의 (2)의 (iv)에 의해 $z$와 $\partial_ju(\cdot, t)$는 유계이고 절대적분가능하다.

$t$를 고정했을 때 $\cos(\omega t)$와 $S(\cdot, t)$의 편도함수가 모두 다항식으로 눌린다는 것을 보인다. 그러면 급감소함수의 (2)의 (iii)에 의해 $\hat{u}(\cdot, t) = \cos(\omega t)A + S(\cdot, t)B$는 급감소하고, $\partial_t\hat{u}(\cdot, t) = -\omega^2S(\cdot, t)A + \cos(\omega t)B$도 그렇다($\omega^2$은 다항식이다). [[bessel-function|베셀 함수]]의 $\mathcal{C}_\nu$를 쓴다. [[bessel-recurrence-relations|베셀 함수의 점화식]]의 (4)에 의해 $x > 0$에서
$$
\begin{aligned}
\cos x &= \sqrt{\pi}\,\mathcal{C}_{-1/2}\Bigl(-\frac{x^2}{4}\Bigr), \\
\frac{\sin x}{x} &= \frac{\sqrt{\pi}}{2}\,\mathcal{C}_{1/2}\Bigl(-\frac{x^2}{4}\Bigr)
\end{aligned}
$$
이고, 양쪽이 연속이고 짝함수이므로 모든 실수 $x$에서 성립한다($x = 0$에서 사인의 몫은 $\sigma(0)$으로 읽는다). $\gamma = \pi^2c^2t^2$으로 두면
$$
\begin{aligned}
\cos(\omega(\xi)t) &= \sqrt{\pi}\,\mathcal{C}_{-1/2}(-\gamma\lVert \xi \rVert^2), \\
S(\xi, t) &= \frac{\sqrt{\pi}}{2}\,t\,\mathcal{C}_{1/2}(-\gamma\lVert \xi \rVert^2)
\end{aligned}
$$
이다. $\mathcal{C}_\nu$는 실수축에서 무한 번 미분가능하고 $\mathcal{C}_\nu' = \mathcal{C}_{\nu+1}$이며(베셀 함수의 (1)의 (i)), $\lVert \xi \rVert^2$은 다항식이므로 두 함수는 $\xi$의 매끄러운 함수이다. 그 편도함수는 $0$ 이상인 정수 $k$에 대한 $\mathcal{C}_{k-1/2}(-\gamma\lVert \xi \rVert^2)$에 다항식을 곱한 것들의 유한 합이다. 그러므로 $\mathcal{C}_{k-1/2}$가 $(-\infty, 0]$에서 유계이면 충분하다. $k = 0, 1$이면 위의 식에서 그렇다. $k \ge 1$이고 $k - 1$과 $k$에서 그러면, $w \le -1$에서 베셀 함수의 (1)의 (ii)로
$$
\begin{aligned}
&\mathcal{C}_{k+1/2}(w) \\
&\ = \frac{\mathcal{C}_{k-3/2}(w) - (k - \frac{1}{2})\mathcal{C}_{k-1/2}(w)}{w}
\end{aligned}
$$
이 유계이고, $[-1, 0]$에서는 연속이므로 유계이다. [[mathematical-induction|귀납법]]으로 모든 $k$에서 그렇다.

이제 $\hat{z}$는 연속이고 절대적분가능하며 $\mathsf{F}\hat{z}(y) = z(-y)$도 절대적분가능하므로, 반전 공식의 (3)을 $\hat{z}$에 쓰면 모든 $\xi$에서
$$
\begin{aligned}
\hat{z}(\xi) &= \int_{\mathbb{R}^n} z(-y)e^{2\pi i\langle \xi, y \rangle}\,dy \\
&= \int_{\mathbb{R}^n} z(x)e^{-2\pi i\langle x, \xi \rangle}\,dx = \mathsf{F}z(\xi)
\end{aligned}
$$
이다. [[plancherel-formula-on-rn|ℝⁿ 의 플랑셰렐 공식]]의 (1)을 $\partial_tu(\cdot, t)$에, (3)을 $u(\cdot, t)$에 쓰면
$$
\begin{aligned}
&\mathfrak{E}_u(t) \\
&\ = \frac{1}{2}\int_{\mathbb{R}^n} \bigl(|\partial_t\hat{u}|^2 + \omega^2|\hat{u}|^2\bigr)(\xi, t)\,d\xi
\end{aligned}
$$
이다. $\xi$와 $t$를 고정하고 $s = \sin(\omega t)$, $k = \cos(\omega t)$로 쓰면 $\omega\hat{u} = \omega Ak + Bs$, $\partial_t\hat{u} = -\omega As + Bk$이다($\xi = 0$에서도 맞다). 제곱해 더하면 $A\overline{B}$가 든 항은 지워지고 $s^2 + k^2 = 1$이므로 적분 안의 값은 $\omega^2|A|^2 + |B|^2$이다.

**(3).** $|\hat{u}|^2 \le 2|A|^2 + 2S^2|B|^2 \le 2|A|^2 + 2t^2|B|^2$이다. $u(\cdot, t)$, $f$, $g$에 플랑셰렐 공식의 (1)을 쓴다.

**(4).** $n = 1$이면 달랑베르 식은 $f$, $g$를 초깃값으로 갖는 해이고(달랑베르 공식의 (1)의 (i)), $n = 3$이면 키르히호프 공식의 함수도 그렇다. 조건 (D)는 두 공식의 가정을 품는다. (1)의 유일성에 의해 $u$와 같다.
:::

## 예시와 반례

:::example[물결 하나의 떨림과 비교]
$n = 1$이고 $f(x) = e^{-\pi x^2}$, $g = 0$이라 합시다. 이 $f$는 급감소하고 $\mathsf{F}f(\xi) = e^{-\pi\xi^2}$입니다. 식은
$$
\begin{aligned}
&u(x, t) \\
&\ = \int_{-\infty}^{\infty} e^{-\pi\xi^2}\cos(2\pi c\xi t)\,e^{2\pi ix\xi}\,d\xi
\end{aligned}
$$
입니다. $\cos(2\pi c\xi t) = \frac{1}{2}(e^{2\pi ict\xi} + e^{-2\pi ict\xi})$을 넣으면 적분 둘이 각각 $x + ct$와 $x - ct$에서의 반전 공식이 되어
$$
u(x, t) = \tfrac{1}{2}\bigl(e^{-\pi(x + ct)^2} + e^{-\pi(x - ct)^2}\bigr)
$$
입니다. 달랑베르 공식이 주파수 쪽에서는 코사인을 두 지수함수로 나누는 일이라는 것을 볼 수 있습니다.
:::

:::example[에너지가 어디에 들어 있는가]
위의 예에서 에너지는
$$
\frac{1}{2}\int_{-\infty}^{\infty} 4\pi^2c^2\xi^2e^{-2\pi\xi^2}\,d\xi = \frac{\pi c^2}{2\sqrt{2}}
$$
입니다. $t = 0$에서 직접 세면 $\frac{c^2}{2}\int 4\pi^2x^2e^{-2\pi x^2}\,dx$로 같은 적분입니다. $\xi = 0$ 가까이의 아주 긴 물결은 에너지에 거의 보태지 않습니다.
:::

:::counterexample[속도의 전체 합이 0 이 아니면 해의 제곱의 적분이 커질 수 있다]
$n = 1$, $f = 0$이고 $g \ge 0$이 $[-R, R]$ 밖에서 $0$인 매끄러운 함수이며 $G = \int g > 0$이라 합시다. $ct > R$이면 $|x| < ct - R$에서 $u(x, t) = \frac{G}{2c}$입니다. 따라서
$$
\int_{-\infty}^{\infty} u(x, t)^2\,dx \ge \frac{G^2}{4c^2} \cdot 2(ct - R)
$$
이고 이 값은 $t$와 함께 한없이 커집니다. 에너지는 보존되지만 $\int u^2$은 보존되지 않습니다. (3)의 오른쪽에 $t^2$이 있으므로 어긋나지 않습니다. 주파수 쪽에서 보면 $\xi = 0$ 가까이에서 $S(\xi, t)$가 $|t|$에 가까운 크기로 자라는 것이 까닭입니다.
:::

:::counterexample[평면파는 이 식으로 적을 수 없다]
$u(x, t) = \cos(2\pi(x_1 - ct))$는 파동방정식의 해이고 어디서나 매끄럽습니다. 그러나 초깃값 $\cos 2\pi x_1$은 멀리서 작아지지 않아 절대적분가능하지 않고, 적분으로 정한 푸리에 변환이 없습니다. 조건 (D)의 (가)도 (나)도 만족하지 않습니다.
:::

## 확인 질문

:::check[$f = 0$이고 $\int_{\mathbb{R}^n} g = 0$이면 $\hat{u}(0, t)$는 얼마입니까? $\int_{\mathbb{R}^n} g \ne 0$이면 어떻습니까?]
$\hat{u}(0, t) = \mathsf{F}f(0) + t\,\mathsf{F}g(0) = t\int g$입니다. 앞의 경우에는 언제나 $0$이고, 뒤의 경우에는 $t$에 비례해 변합니다. $\hat{u}(0, t)$는 $\int u(x, t)\,dx$이므로, 해의 전체 적분은 언제나 $\int f + t\int g$입니다.
:::

:::check[조건 (D)의 (가)에서 $f$를 $g$보다 한 번 더 미분할 수 있게 한 까닭은 무엇입니까?]
$\mathsf{F}f$에는 크기가 줄지 않는 $\cos(\omega t)$가 곱해지지만 $\mathsf{F}g$에는 $\lVert \xi \rVert$가 클 때 $\omega^{-1}$ 이하인 $S$가 곱해집니다. 높은 주파수에서 $\lVert \xi \rVert$의 거듭제곱 하나만큼 덜 요구해도 같은 어림을 얻습니다.
:::
