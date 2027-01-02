---
title: 유사등각 변환과 폭발하는 해의 식
title_en: The Pseudo-Conformal Transformation and an Explicit Blow-Up Solution
aliases: [유사등각 변환, 렌즈 변환, 비선형 슈뢰딩거 방정식의 폭발하는 해, pseudo-conformal transformation, pseudoconformal symmetry, minimal mass blow-up solution]
kind: theorem
field: partial-differential-equations
msc: ["35Q55", "35B44", "35B06"]
level: grad
summary: 시각을 뒤집고 자리를 시각으로 나누고 이차의 위상을 곱하는 변환은 차원과 거듭제곱이 맞을 때 비선형 슈뢰딩거 방정식의 해를 해로 보낸다. 정상파에 쓰면 질량이 한 점에 모두 모이며 폭발하는 해가 식으로 나오고, 모든 시각의 해를 보장하는 질량의 문턱을 더 올릴 수 없음을 알게 된다.
requires: [local-existence-for-the-nonlinear-schrodinger-equation, global-solutions-of-the-nonlinear-schrodinger-equation, solitons-of-the-nonlinear-schrodinger-equation, virial-identity-and-blow-up, schrodinger-equation-and-probability-current, gaussian-wave-packets, change-of-variables-on-open-sets, complex-valued-integrals-over-open-sets, parameter-integrals-over-open-sets]
proof: full
sources:
  - ref: holmer-roudenko-blow-up-cubic-nls
    loc: "2절, 일반적인 거듭제곱의 방정식과 질량 임계인 경우의 주, p.8–11"
    checked: original
    note: "출처에서 가져온 것은 방정식과, 질량 임계인 거듭제곱에서는 바닥상태의 질량이 문턱이 된다는 배경이다. 변환의 식과 (1)–(4)의 계산은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $\sigma$는 자연수, $\kappa$는 실수이다. 비선형 슈뢰딩거 방정식과 $\mathbf{H}^s$-해, 최대 해, $T_+$는 [[local-existence-for-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 짧은 시각의 해]]의 것이고, 고전적인 해의 미분 조건은 [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식과 확률흐름]]의 것이다. $0$을 원소로 갖지 않는 구간 $I$에서는, $t_0 \in I$마다 $u(t_0 + t)$가 $I - t_0$에서의 $\mathbf{H}^s$-해일 때 $u$를 $I$에서의 $\mathbf{H}^s$-해라 한다.

다음이 성립한다.

1. (**유사등각 변환**) $I' \subseteq (0, \infty)$가 열린구간이고 $I = \{1/t : t \in I'\}$이라 하자. $u : \mathbb{R}^n \times I' \to \mathbb{C}$가 비선형 슈뢰딩거 방정식을 모든 점에서 만족하면, $\mathbb{R}^n \times I$에서
   $$
   \begin{aligned}
   v(x, t) &= t^{-n/2}e^{i\lVert x \rVert^2/(2t)} \\
   &\quad \cdot \overline{u\Bigl(\frac xt, \frac1t\Bigr)}
   \end{aligned}
   $$
   로 정한 $v$는
   $$
   \begin{aligned}
   i\partial_tv &= -\frac12\operatorname{lap}v \\
   &\quad + \kappa t^{n\sigma-2}|v|^{2\sigma}v
   \end{aligned}
   $$
   를 만족한다. 특히 $\kappa = 0$이거나 $n\sigma = 2$이면 $v$는 $u$와 같은 방정식의 해이다.
2. (**질량**) (1)에서 $u(\cdot, \frac1t) \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$이면 $v(\cdot, t)$도 그렇고
   $$
   \begin{aligned}
   &\int_{\mathbb{R}^n}|v(x, t)|^2\,dx \\
   &\quad = \int_{\mathbb{R}^n}\Bigl|u\Bigl(x, \frac1t\Bigr)\Bigr|^2dx
   \end{aligned}
   $$
   이다.
3. (**폭발하는 해**) $n = 1$, $\sigma = 2$, $\kappa = -1$이고
   $$
   Q(x) = \Bigl(\frac38\Bigr)^{1/4}(\operatorname{sech}x)^{1/2}
   $$
   이라 하자. $x \in \mathbb{R}$, $t > 0$에서
   $$
   \begin{aligned}
   v(x, t) &= \frac{1}{\sqrt t}Q\Bigl(\frac xt\Bigr) \\
   &\quad \cdot e^{i(x^2/(2t) - 1/(8t))}
   \end{aligned}
   $$
   로 둔다.
   - (i) 모든 자연수 $k$에 대하여 $t$를 $Jv(\cdot, t)$로 보내는 함수는 $(0, \infty)$에서의 $\mathbf{H}^k$-해이고 $\lVert Jv(\cdot, t) \rVert^4 = \dfrac{3\pi^2}{8}$이다.
   - (ii) $\mathsf{K} = \int Q'^2$, $\mathsf{Y} = \int y^2Q(y)^2\,dy$이면
     $$
     \lVert \mathsf{D}Jv(\cdot, t) \rVert^2 = \frac{\mathsf{K}}{t^2} + \mathsf{Y}
     $$
     이다.
   - (iii) (질량이 모인다) $r > 0$이면 $t \to 0$일 때 $\int_{-r}^r|v(x, t)|^2\,dx \to \int Q^2$이다.
   - (iv) $T > 0$이면 $w(x, t) = \overline{v(x, T - t)}$는 처음값이 $J\overline{v(\cdot, T)}$인 최대 해이고 $T_+ = T$, $T_- = -\infty$이다.
4. (**문턱을 올릴 수 없다**) $n = 1$, $\sigma = 2$, $\kappa < 0$이라 하자. 모든 $T > 0$에 대하여 $\lVert u_0 \rVert^4 = \dfrac{3\pi^2}{8|\kappa|}$이고 최대 해의 $T_+$가 $T$인 $u_0 \in \mathbf{H}^1$이 있다. 또 모든 $c > 1$에 대하여 $\lVert u_0 \rVert^4 = \dfrac{3\pi^2c^4}{8|\kappa|}$이고 $T_+ < \infty$인 $u_0 \in \mathbf{H}^1$이 있다.
:::

:::english
Let $n$, $\sigma$ be natural numbers and $\kappa$ real. The nonlinear Schrödinger equation, $\mathbf{H}^s$-solutions, maximal solutions and $T_+$ are as in the entry on local existence, and the differentiability conditions for classical solutions are those of the entry on the Schrödinger equation and the probability current. On an interval $I$ not containing $0$, $u$ is called an $\mathbf{H}^s$-solution if $u(t_0 + t)$ is an $\mathbf{H}^s$-solution on $I - t_0$ for every $t_0 \in I$.

1. (**Pseudo-conformal transformation**) Let $I' \subseteq (0, \infty)$ be an open interval and $I = \{1/t : t \in I'\}$. If $u : \mathbb{R}^n \times I' \to \mathbb{C}$ satisfies the nonlinear Schrödinger equation at every point, then $v(x, t) = t^{-n/2}e^{i\lVert x \rVert^2/(2t)}\overline{u(x/t, 1/t)}$ on $\mathbb{R}^n \times I$ satisfies $i\partial_tv = -\frac12\operatorname{lap}v + \kappa t^{n\sigma-2}|v|^{2\sigma}v$. In particular, if $\kappa = 0$ or $n\sigma = 2$, then $v$ solves the same equation as $u$.
2. (**Mass**) If $u(\cdot, \frac1t) \in \mathcal{R}^2(\mathbb{R}^n; \mathbb{C})$ in (1), then so is $v(\cdot, t)$, and $\int|v(x, t)|^2\,dx = \int|u(x, \frac1t)|^2\,dx$.
3. (**A solution that blows up**) Let $n = 1$, $\sigma = 2$, $\kappa = -1$ and $Q(x) = (\frac38)^{1/4}(\operatorname{sech}x)^{1/2}$. For $x \in \mathbb{R}$, $t > 0$ put $v(x, t) = t^{-1/2}Q(x/t)e^{i(x^2/(2t) - 1/(8t))}$.
   - (i) For every natural number $k$ the function taking $t$ to $Jv(\cdot, t)$ is an $\mathbf{H}^k$-solution on $(0, \infty)$, and $\lVert Jv(\cdot, t) \rVert^4 = \frac{3\pi^2}{8}$.
   - (ii) With $\mathsf{K} = \int Q'^2$ and $\mathsf{Y} = \int y^2Q(y)^2\,dy$, $\lVert \mathsf{D}Jv(\cdot, t) \rVert^2 = \frac{\mathsf{K}}{t^2} + \mathsf{Y}$.
   - (iii) (The mass concentrates) For $r > 0$, $\int_{-r}^r|v(x, t)|^2\,dx \to \int Q^2$ as $t \to 0$.
   - (iv) For $T > 0$, $w(x, t) = \overline{v(x, T - t)}$ is the maximal solution with initial value $J\overline{v(\cdot, T)}$, and $T_+ = T$, $T_- = -\infty$.
4. (**The threshold cannot be raised**) Let $n = 1$, $\sigma = 2$, $\kappa < 0$. For every $T > 0$ there is $u_0 \in \mathbf{H}^1$ with $\lVert u_0 \rVert^4 = \frac{3\pi^2}{8|\kappa|}$ whose maximal solution has $T_+ = T$. Moreover, for every $c > 1$ there is $u_0 \in \mathbf{H}^1$ with $\lVert u_0 \rVert^4 = \frac{3\pi^2c^4}{8|\kappa|}$ and $T_+ < \infty$.
:::

## 직관

볼록렌즈 하나를 생각해 봅시다. 나란히 오는 빛을 렌즈에 통과시키면 초점에 모입니다. 렌즈가 하는 일은 빛의 단면에 이차의 위상 $e^{-i\lVert x \rVert^2/(2f)}$을 곱하는 것뿐입니다. 가운데에서 먼 곳일수록 안쪽으로 더 빨리 가게 만드는 것입니다. 유사등각 변환은 이 일을 방정식의 말로 옮긴 것입니다. 이차의 위상을 곱하고, 자리와 시각의 눈금을 그에 맞게 바꿉니다.

자유로운 방정식에서는 어떤 거듭제곱도 없으니 이 변환이 늘 통합니다. 비선형항이 있으면 시각에 따라 세기가 $t^{n\sigma-2}$배로 달라집니다. 자리를 $t$배로 늘이면 $|v|^{2\sigma}$은 $t^{-n\sigma}$배가 되는데 라플라스 작용소의 항은 $t^{-2}$배가 되기 때문입니다. $n\sigma = 2$일 때만 둘이 맞아떨어집니다. 질량이 크기 바꾸기에서 변하지 않는 것과 같은 조건입니다.

모양이 변하지 않는 정상파에 렌즈를 대면 어떻게 될까요? 비선형항과 퍼짐이 비겨 있으므로 모양은 그대로인 채 너비만 $t$에 비례하여 줄어듭니다. $t$가 $0$으로 가면 질량 전부가 한 점에 모입니다. 그래서 질량이 문턱과 정확히 같은 해가 폭발합니다. 앞에서 본 비리얼 등식에서는 질량의 일부가 밖에 남는 폭발을 보았습니다. 여기서는 아무것도 남지 않습니다.

## 증명

:::idea
(1)은 직접 미분한다. 위상과 늘이기에서 나오는 항들이 서로 지워지고 $t^{-n/2-2}e^{i\lVert x \rVert^2/(2t)}$와 $\overline{i\partial_\tau u + \frac12\operatorname{lap}u}$의 곱만 남는다. (3)은 정상파 $e^{it/8}Q$에 (1)을 쓴 것이다.
:::

:::hint
$\theta = \frac{\lVert x \rVert^2}{2t}$이면 $\partial_t\theta = -\frac{\lVert x \rVert^2}{2t^2}$, $\partial_j\theta = \frac{x_j}{t}$, $\operatorname{lap}\theta = \frac nt$이다.
:::

:::hint
(4)의 뒷부분에서는 $cQ$의 에너지가 음수임을 보이고 비리얼 등식을 쓴다.
:::

:::proof
**(1).** $\theta = \frac{\lVert x \rVert^2}{2t}$, $E = t^{-n/2}e^{i\theta}$로 쓰고, $u$와 그 편도함수의 값은 모두 $(\frac xt, \frac1t)$에서 잡는다. $u$의 시각 변수를 $\tau$로 쓴다. 연쇄법칙에 의해
$$
\begin{aligned}
\partial_tv &= E\Bigl(-\frac{n}{2t} - \frac{i\lVert x \rVert^2}{2t^2}\Bigr)\overline{u} \\
&\quad - \frac{E}{t^2}\sum_jx_j\overline{\partial_ju} - \frac{E}{t^2}\overline{\partial_\tau u}, \\
\partial_jv &= \frac{iEx_j}{t}\overline{u} + \frac Et\overline{\partial_ju}, \\
\operatorname{lap}v &= E\Bigl(\frac{in}{t} - \frac{\lVert x \rVert^2}{t^2}\Bigr)\overline{u} \\
&\quad + \frac{2iE}{t^2}\sum_jx_j\overline{\partial_ju} + \frac{E}{t^2}\overline{\operatorname{lap}u}
\end{aligned}
$$
이다. $i\partial_tv + \frac12\operatorname{lap}v$에서 $\overline{u}$의 계수와 $\overline{\partial_ju}$의 계수는 $0$이고
$$
\begin{aligned}
&i\partial_tv + \frac12\operatorname{lap}v \\
&\ = \frac{E}{t^2}\Bigl(-i\,\overline{\partial_\tau u} + \frac12\overline{\operatorname{lap}u}\Bigr) \\
&\ = \frac{E}{t^2}\,\overline{i\partial_\tau u + \frac12\operatorname{lap}u} \\
&\ = \frac{E}{t^2}\,\kappa|u|^{2\sigma}\overline{u}
\end{aligned}
$$
이다. $v = E\overline{u}$이고 $|v|^{2\sigma} = t^{-n\sigma}|u|^{2\sigma}$이므로 오른쪽은 $\kappa t^{n\sigma-2}|v|^{2\sigma}v$이다. 필요한 편도함수가 있고 연속이라는 것도 위의 식에서 보인다.

**(2).** $|v(x, t)|^2 = t^{-n}|u(\frac xt, \frac1t)|^2$에 [[change-of-variables-on-open-sets|변수 바꾸기]]의 (5)를 쓴다.

**(3).** [[solitons-of-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 솔리톤]]의 (1)에서 $\sigma = 2$, $\omega = \frac18$, $\theta = x_0 = 0$으로 두면 높이는 $(3\omega)^{1/4} = (\frac38)^{1/4}$이고 $\sigma\sqrt{2\omega} = 1$이다. 그래서 $u(x, t) = e^{it/8}Q(x)$는 방정식을 모든 점에서 만족하고, (1)의 $v$는 진술의 $v$이다. $n\sigma = 2$이므로 $v$도 같은 방정식을 $\mathbb{R} \times (0, \infty)$의 모든 점에서 만족한다.

(i) $(\operatorname{sech}x)^{1/2}$의 모든 도함수는 $\tanh x$의 다항식과 $(\operatorname{sech}x)^{1/2}$의 곱이므로 $e^{-|x|/2}$의 상수배로 눌린다. 그러므로 $(0, \infty)$의 닫힌 유계 구간 $[t_1, t_2]$마다, $0 \le j \le k$에서 $|\partial_x^jv(x, t)| \le C(1 + |x|)^ke^{-|x|/(2t_2)}$인 $C$가 있다. $\partial_x^jv$는 $(x, t)$의 연속함수이므로 [[complex-valued-integrals-over-open-sets|극한과 적분을 바꾸는 정리]](그 항목의 (3)의 (iii))에 의해 $t$를 $J\partial_x^jv(\cdot, t) = \mathsf{D}^jJv(\cdot, t)$로 보내는 함수는 $\mathbf{L}^2$에서 연속이고, 따라서 $Jv(\cdot, t)$는 $\mathbf{H}^k$에서 연속이다. $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$이면 $v$의 방정식에 $\overline{\varphi}$를 곱해 적분하고 부분적분하여
$$
\begin{aligned}
&i\frac{d}{dt}\int v\overline{\varphi} \\
&\ = -\frac12\int v\,\overline{\varphi''} - \int|v|^4v\overline{\varphi}
\end{aligned}
$$
를 얻는다. 적분이 콤팩트 집합 위의 것이므로 [[parameter-integrals-over-open-sets|매개변수 적분]]의 (4)로 적분 안에서 미분할 수 있다. [[local-existence-for-the-nonlinear-schrodinger-equation|짧은 시각의 해]]의 (5)의 (i)에 의해 $\mathbf{H}^k$-해이다. (2)와 솔리톤 항목의 (4)에 의해 질량의 제곱은 $\frac{3\pi^2}{8}$이다.

(ii) $y = \frac xt$로 쓰면 $\partial_xv = t^{-1/2}\bigl(\frac1tQ'(y) + iyQ(y)\bigr)$에 절댓값 $1$인 수를 곱한 것이다. $Q$는 실수값이므로 $|\partial_xv|^2 = t^{-1}\bigl(t^{-2}Q'(y)^2 + y^2Q(y)^2\bigr)$이고, $dx = t\,dy$이다.

(iii) 변수를 바꾸면 적분은 $\int_{-r/t}^{r/t}Q^2$이다.

(iv) 존재 항목의 (6)의 (i)에 의해 $w$는 $(-\infty, T)$에서의 $\mathbf{H}^1$-해이다. (ii)에 의해 $t \to T$일 때 $\lVert \mathsf{D}Jw(\cdot, t) \rVert \to \infty$이다. 최대 해가 $T$를 넘어 계속된다면 $\mathbf{H}^1$의 노름이 $T$의 가까이에서 유계여야 하므로 모순이다.

**(4).** $\kappa = -1$이면 앞부분은 (3)의 (iv)이다. 뒷부분에서는 $u_0 = cJQ$로 둔다. $\mathsf{S} = \int Q^6$이라 하면 $\mathcal{E}(JQ) = \frac12\mathsf{K} - \frac13\mathsf{S} = 0$이므로(솔리톤 항목의 (4))
$$
\begin{aligned}
\mathcal{E}(cJQ) &= \frac{c^2}{2}\mathsf{K} - \frac{c^6}{3}\mathsf{S} \\
&= \frac{\mathsf{K}}{2}(c^2 - c^6) < 0
\end{aligned}
$$
이다. $xQ \in \mathcal{R}^2(\mathbb{R}; \mathbb{C})$이고 $n\sigma = 2$이므로 [[virial-identity-and-blow-up|비리얼 등식과 폭발]]의 (4)의 (i)에 의해 $T_+ < \infty$이다. 일반적인 $\kappa < 0$에서는 존재 항목의 (6)의 (iv)에 의해 $|\kappa|^{-1/4}$을 곱한 것이 $\kappa$의 방정식의 해이고, 질량의 제곱은 $|\kappa|^{-1}$배가 된다.
:::

## 예시와 반례

:::example[수로 본 폭발]
$\mathsf{K} = \frac18\int Q^2 \approx 0.2405$이고 $\mathsf{Y} \approx 4.747$입니다. $t = 1$에서 $v(\cdot, 1)$의 최댓값은 $(\frac38)^{1/4} \approx 0.783$이고 $\lVert \mathsf{D}Jv \rVert^2 \approx 4.99$입니다. $t = 0.01$이면 최댓값은 $7.83$, $\lVert \mathsf{D}Jv \rVert^2$은 약 $2410$입니다. 질량은 내내 $\sqrt{3\pi^2/8} \approx 1.924$입니다. 에너지도 $\frac12\mathsf{Y}$로 일정합니다. 운동에너지의 큰 부분이 비선형항과 정확히 상쇄하기 때문입니다.
:::

:::example[자유로운 방정식의 가우스 함수]
$\kappa = 0$이면 모든 차원에서 변환을 쓸 수 있습니다. $n = 1$에서 $u(x, t) = (1 + it)^{-1/2}e^{-x^2/(2(1 + it))}$는 자유로운 해입니다([[gaussian-wave-packets|가우스 파동묶음]]의 것을 폭 하나에 쓴 것). 이것을 변환하면 $t > 0$에서
$$
\begin{aligned}
v(x, t) &= t^{-1/2}e^{ix^2/(2t)}\Bigl(1 - \frac it\Bigr)^{-1/2} \\
&\quad \cdot \exp\Bigl(-\frac{x^2}{2t(t - i)}\Bigr)
\end{aligned}
$$
입니다. 지수를 더하면 $\frac{ix^2}{2t} - \frac{x^2}{2t(t - i)} = -\frac{x^2}{2(1 + it)}$이고 앞의 수는 $(t - i)^{-1/2}$이므로, $v$는 처음의 $u$에 절댓값이 $1$인 상수를 곱한 것입니다. 이 가우스 함수는 렌즈를 대도 변하지 않는 해입니다.
:::

:::counterexample[거듭제곱이 맞지 않으면 방정식이 바뀐다]
$n = 1$, $\sigma = 1$, $\kappa = -1$이면 $n\sigma - 2 = -1$이고, $v$가 만족하는 방정식의 비선형항은 $-\frac1t|v|^2v$입니다. 솔리톤을 변환하면 크기가 $\frac{1}{\sqrt t}\operatorname{sech}\frac xt$인 함수가 되지만, 이것은 원래 방정식의 해가 아닙니다. 1차원의 세제곱 방정식에서는 $\mathbf{H}^1$의 처음값에서 시작한 해가 폭발하지 않으므로([[global-solutions-of-the-nonlinear-schrodinger-equation|모든 시각의 해]]의 (1)) 그럴 수밖에 없습니다.
:::

:::counterexample[부등식의 등호를 넣을 수 없다]
[[global-solutions-of-the-nonlinear-schrodinger-equation|모든 시각의 해]]의 (1)의 (iii)에서 부등호를 $\le$로 바꾸면 거짓입니다. (3)의 $w$가 등호인 처음값에서 폭발합니다. 그러나 등호인 처음값이 언제나 폭발하는 것도 아닙니다. 정상파 $e^{it/8}Q$의 질량도 같은 값입니다. 질량이 문턱과 같으면 질량만으로는 아무것도 정해지지 않습니다.
:::

## 확인 질문

:::check[(3)의 해 $w$에서 $G(t) = \int x^2|w(x, t)|^2\,dx$를 구하고, 비리얼 등식과 맞는지 보라.]
$|v(x, t)|^2 = \frac1tQ(\frac xt)^2$이므로 $\int x^2|v|^2\,dx = t^2\mathsf{Y}$이고 $G(t) = (T - t)^2\mathsf{Y}$입니다. $G'' = 2\mathsf{Y}$이고 에너지가 $\frac12\mathsf{Y}$이므로 $G'' = 4\mathcal{E}$입니다. $G'(0)^2 = 4T^2\mathsf{Y}^2 = 8\mathcal{E}G(0)$이어서 비리얼 등식의 폭발 조건 (iii)에는 등호로 걸려 빠집니다. 그래도 폭발하므로 그 조건은 필요조건이 아닙니다.
:::

:::check[변환을 두 번 하면 무엇이 되는가?]
$v$를 다시 변환하면 $t^{-n/2}e^{i\lVert x \rVert^2/(2t)}\overline{v(\frac xt, \frac1t)}$이고, $v(\frac xt, \frac1t) = t^{n/2}e^{i\lVert x \rVert^2/(2t)}\overline{u(x, t)}$이므로 원래의 $u(x, t)$가 됩니다. 변환은 스스로의 역입니다.
:::
