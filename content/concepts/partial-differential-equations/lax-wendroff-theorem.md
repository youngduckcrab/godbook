---
title: 랙스–벤드로프 정리
title_en: The Lax–Wendroff Theorem
aliases: [Lax–Wendroff theorem, Lax-Wendroff theorem]
kind: theorem
field: partial-differential-equations
msc: ["65M12", "65M08", "35L65"]
level: grad
summary: 격자비를 정해 두고 칸의 너비를 0으로 보낼 때, 유한부피법의 수치해가 고르게 유계이고 적분의 뜻으로 어떤 함수에 모이면 그 극한은 보존법칙의 약한 해이다. 방법이 단조이면 그 극한은 엔트로피 해이다.
requires: [finite-volume-method, monotone-schemes, discrete-entropy-inequality, entropy-solution, weak-solution-of-a-conservation-law, integrable-functions-continuous-in-time, mollification-of-integrable-functions, continuous-on-compact-is-uniformly-continuous, mean-value-theorem, rankine-hugoniot-condition, entropy-condition-for-shocks]
proof: full
sources:
  - ref: eymard-gallouet-herbin-finite-volume-methods
    loc: "Theorem 21.2 와 그 증명 (인쇄 p.145–148), Remark 20.2 (p.132), Remark 21.6 (p.148)"
    checked: original
    note: "출처는 칸의 너비가 고르지 않아도 되는 격자에서, 수치해가 유계이고 거의 모든 점에서 모인다고 가정한다. 이 항목은 고른 격자에서 격자비를 정해 두고, 상자마다 적분의 뜻으로 모이며 극한이 시각에 이어지는 유계함수라고 가정한다. 출처는 콜모고로프의 정리로 평행이동의 차가 함께 작아지는 것을 얻고, 이 항목은 극한 하나의 평행이동만 써서 그 정리를 쓰지 않는다. 출처는 엔트로피 부등식을 가정하고, 이 항목의 (2)는 단조에서 얻는다. Remark 20.2 는 유계이고 적분의 뜻으로 모이는 수치해에서 이웃한 값의 차에 h 를 곱한 합이 0 으로 간다는 것을 따로 적으며, 수치 유량을 유량함수로 바꿀 때 쓰는 사실이다. Remark 21.6 은 이 정리를 쓰려면 수치해의 열의 콤팩트성이 따로 필요하다고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$F : \mathbb{R} \to \mathbb{R}$는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 뜻으로 국소 립시츠이고, $f : \mathbb{R} \to \mathbb{R}$는 유계이고 상자마다 적분가능하다. 격자비, 수치 유량, 수치해는 [[finite-volume-method|유한부피법과 CFL 조건]]의 것이고, $E_T$, $G_T$, $\mathfrak{B}_T$와 거의 같다는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다.

$0 < T \le \infty$이고 $r > 0$은 정해 둔 격자비이며 $\mathsf{g}$는 $F$의 수치 유량이다. $(h_i)$는 $0$으로 가는 양의 실수의 열이고, $u_i$는 칸의 너비가 $h_i$, 시각 간격이 $rh_i$인 격자에서 $\mathsf{g}$로 구한 초깃값이 $f$인 수치해이다. $r$과 $\mathsf{g}$는 $i$에 따라 바뀌지 않는다. 다음 두 조건을 가정한다.

- (가) 실수 $K$가 있어 모든 $i$와 $E_T$의 모든 점에서 $|u_i| \le K$이다.
- (나) $u \in \mathfrak{B}_T$가 있어, $G_T$에 포함되는 모든 비퇴화 닫힌 상자 $B$에서 $i \to \infty$일 때 $\int_B |u_i - u| \to 0$이다.

다음이 성립한다.

1. (**극한은 약한 해이다**) $u(\cdot, 0)$은 $f$와 거의 같고, $u$는 $E_T$ 위의 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]이다.
2. (**단조이면 엔트로피 해이다**) $m \le f \le M$이고 격자비가 $r$인 $\mathsf{g}$의 방법이 [[monotone-schemes|단조 방법의 안정성]]의 뜻으로 $[m, M]$에서 단조이면, $u$는 $E_T$ 위의 $F$의 엔트로피 해이다. 이때 (가)는 저절로 성립한다.
:::

:::english
$F : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz in the sense of the item on entropy solutions, and $f : \mathbb{R} \to \mathbb{R}$ is bounded and integrable on every box. The mesh ratio, numerical fluxes and numerical solutions are those of the item on the finite volume method; $E_T$, $G_T$, $\mathfrak{B}_T$ and almost equality are those of the item on bounded functions continuous in time.

Let $0 < T \le \infty$, let $r > 0$ be a fixed mesh ratio and let $\mathsf{g}$ be a numerical flux of $F$. Let $(h_i)$ be a sequence of positive real numbers tending to $0$, and let $u_i$ be the numerical solution with initial value $f$ computed with $\mathsf{g}$ on the grid with cell width $h_i$ and time step $rh_i$. Neither $r$ nor $\mathsf{g}$ depends on $i$. Assume the following two conditions.

- (a) There is a real $K$ with $|u_i| \le K$ for all $i$ and at every point of $E_T$.
- (b) There is $u \in \mathfrak{B}_T$ such that $\int_B |u_i - u| \to 0$ as $i \to \infty$ for every nondegenerate closed box $B$ contained in $G_T$.

The following hold.

1. (**The limit is a weak solution**) $u(\cdot, 0)$ is almost equal to $f$, and $u$ is a weak solution of the conservation law on $E_T$.
2. (**If monotone, an entropy solution**) If $m \le f \le M$ and the scheme of $\mathsf{g}$ with mesh ratio $r$ is monotone on $[m, M]$ in the sense of the item on monotone schemes, then $u$ is an entropy solution of $F$ on $E_T$. In this case (a) holds automatically.
:::

## 직관

수치해는 도약투성이라 미분방정식에 넣을 수 없습니다. 그러나 약한 해의 뜻도 해를 미분하지 않습니다. 시험함수를 곱하고 미분을 시험함수로 옮깁니다. 유한부피법의 점화식은 두 경계의 유량의 차로 되어 있으므로, 시험함수의 값을 곱해 더하면 같은 일이 일어납니다. 차분이 모두 시험함수로 옮겨 가고, 칸이 작아지면 시험함수의 차분몫은 미분계수가 됩니다.

남는 일은 수치 유량 $\mathsf{g}(u_j, u_{j+1})$을 $F(u_j)$로 바꾸는 것입니다. 둘의 차이는 이웃한 두 값의 차 이하에 상수를 곱한 것입니다. 수치해가 적분의 뜻으로 한 함수에 모이면, 한 칸 옆으로 옮긴 수치해도 같은 함수에 모이므로 이 차의 적분은 $0$으로 갑니다.

이 정리는 수치해가 모인다는 것을 가정합니다. 모이지 않을 가능성은 다루지 않습니다. 대신 모이기만 하면 충격파가 틀린 빠르기로 움직이는 일은 없다고 보장합니다. 어느 약한 해로 모이는지는 (1)만으로 알 수 없고, 단조 같은 조건이 더 있어야 엔트로피 해로 정해집니다.

## 증명

:::idea
격자에서의 합을 평면 위의 적분으로 읽는다. 시험함수의 차분몫은 편도함수로 고르게 수렴하고, $\mathsf{g}(u_i(x, t), u_i(x + h_i, t))$와 $F(u_i(x, t))$의 차의 적분은 $u$의 평행이동이 연속이라는 것과 $u_i \to u$로 누른다.
:::

:::hint
$|u_i(x + h, t) - u_i(x, t)|$의 적분을 $u_i(x + h, t) - u(x + h, t)$, $u(x + h, t) - u(x, t)$, $u(x, t) - u_i(x, t)$의 세 조각으로 나눈다.
:::

:::hint
시험함수를 시각 $0$에서 $0$이 아니게 잡으면 $f$가 들어 있는 항이 남는다. 그것을 $u$의 식과 견주면 $u(\cdot, 0)$이 $f$와 거의 같다는 것이 나온다.
:::

:::proof
$|u| \le K$이고 $|f| \le K$라고 해도 된다($K$를 키운다). $\Lambda$를 $[-K, K]$에서의 $F$의 립시츠 상수, $\Lambda_2$를 $[-K, K]$에서의 $\mathsf{g}$의 둘째 립시츠 상수라 하자.

**준비.** $0 < t_* < T$이고 $R > 0$이라 하고 $S = \{(x, t) : |x| < R,\ 0 < t < t_*\}$로 둔다. 먼저
$$
\int_S |u_i - u| \to 0
$$
이다. $0 < \eta < t_*$이면 $t \ge \eta$인 부분은 $G_T$에 포함되는 닫힌 상자이므로 (나)에 의해 $0$으로 가고, $t < \eta$인 부분의 적분은 언제나 $4KR\eta$ 이하이다. $\eta$는 얼마든지 작게 잡을 수 있다.

다음으로
$$
\int_S |u_i(x + h_i, t) - u_i(x, t)| \to 0
$$
이다. $h_i \le 1$이면 이 적분은
$$
\begin{aligned}
&2\int_{S'} |u_i - u| \\
&\quad + \int_S |u(x + h_i, t) - u(x, t)|
\end{aligned}
$$
이하이다. 여기서 $S'$은 $S$의 $R$을 $R + 1$로 바꾼 것이다. 첫 항은 방금 본 것에 의해 $0$으로 간다. 둘째 항에서도 $t < \eta$인 부분은 $4KR\eta$ 이하이고, $t \ge \eta$인 부분은 [[mollification-of-integrable-functions|상자마다 적분가능한 함수의 평행이동과 매끄럽게 하기]]의 (1)에 의해 $0$으로 간다.

**(1).** $\varphi \in C_c^1(\mathbb{R}^2)$가 어떤 $t_1 < T$에 대하여 $t \ge t_1$인 모든 점에서 $0$이라 하자. $i$를 정하고 $h = h_i$, $\tau = rh$로 쓴다. $u_j^n$은 $u_i$의 격자해이고 $\varphi_j^n = \varphi(jh, n\tau)$이다. $n_1\tau \ge t_1$인 $n_1$을 잡고 유한부피법과 CFL 조건의 (3)의 (iii)을 $n_0 = 0$으로 쓰면 $\varphi_j^{n_1} = 0$이므로
$$
\begin{aligned}
0 &= h\sum_{j \in \mathbb{Z}} u_j^0\varphi_j^0 \\
&\ + \sum_{n=0}^{n_1-1}\sum_{j \in \mathbb{Z}} \Bigl( h\,u_j^n\bigl(\varphi_j^{n+1} - \varphi_j^n\bigr) \\
&\quad + \tau\,\mathsf{g}(u_j^n, u_{j+1}^n) \\
&\qquad \times \bigl(\varphi_{j+1}^{n+1} - \varphi_j^{n+1}\bigr) \Bigr)
\end{aligned}
$$
이다. $x \in [jh, (j+1)h)$, $n\tau \le t < (n+1)\tau$일 때
$$
\begin{aligned}
D_2(x, t) &= \frac{\varphi_j^{n+1} - \varphi_j^n}{\tau}, \\
D_1(x, t) &= \frac{\varphi_{j+1}^{n+1} - \varphi_j^{n+1}}{h}
\end{aligned}
$$
로 두면 이 식은
$$
\begin{aligned}
0 &= h\sum_{j \in \mathbb{Z}} u_j^0\varphi_j^0 \\
&\ + \int_{t > 0} \Bigl(u_i\,D_2 \\
&\qquad + \mathsf{g}\bigl(u_i(x, t), u_i(x + h, t)\bigr)D_1\Bigr)
\end{aligned}
$$
이다.

[[mean-value-theorem|평균값 정리]]에 의해 $D_2(x, t)$와 $D_1(x, t)$는 각각 $(x, t)$에서의 거리가 $h + \tau$ 이하인 점에서의 $\partial_2\varphi$와 $\partial_1\varphi$의 값이다. 두 편도함수는 연속이고 콤팩트 집합 밖에서 $0$이므로 [[continuous-on-compact-is-uniformly-continuous|콤팩트 집합 위의 연속함수는 고르게 연속]]이라는 정리에 의해 고르게 연속이다. 그래서 $i \to \infty$일 때 $D_2 \to \partial_2\varphi$, $D_1 \to \partial_1\varphi$는 평면에서 고르다. $D_1$, $D_2$, $\partial_1\varphi$, $\partial_2\varphi$가 모두 $|x| \ge R$이거나 $t \ge t_1$일 때 $0$이 되게 하는 $R$을 $h_i \le 1$인 모든 $i$에서 하나로 잡을 수 있다. $t_* = t_1$로 두고 $S$를 준비의 집합이라 하자. $t_1 < T$이므로 $S$에서는 (가)에 의해 $u_i$와 $\mathsf{g}(\cdot)$의 값이 $i$에 관계없이 유계이다. 따라서 $D_2$, $D_1$을 편도함수로 바꿀 때의 오차는 $0$으로 간다.

다음으로 $S$에서
$$
\begin{aligned}
&\bigl|\mathsf{g}\bigl(u_i(x, t), u_i(x + h, t)\bigr) \\
&\qquad - F(u(x, t))\bigr| \\
&\le \Lambda_2|u_i(x + h, t) - u_i(x, t)| \\
&\quad + \Lambda|u_i(x, t) - u(x, t)|
\end{aligned}
$$
이므로 준비에 의해 이것의 $S$ 위의 적분은 $0$으로 간다.

처음 항을 본다. $x \in [jh, (j+1)h)$일 때의 값이 $u_j^0$, $\varphi_j^0$인 함수를 $f_i$, $\phi_i$라 하면 그 항은 $\int_{\mathbb{R}} f_i\phi_i$이다. 유한부피법과 CFL 조건의 (2)의 (iv)에 의해 $\int_{-R}^{R} |f_i - f| \to 0$이고, $\phi_i$는 $\varphi(\cdot, 0)$으로 고르게 수렴하며 $|x| \ge R + 1$이면 $0$이다. 그러므로 극한은 $\int_{\mathbb{R}} f(x)\varphi(x, 0)\,dx$이다. 모으면
$$
\begin{aligned}
&\int_{G_T} \bigl(u\,\partial_2\varphi + F(u)\,\partial_1\varphi\bigr) \\
&\quad + \int_{\mathbb{R}} f(x)\varphi(x, 0)\,dx = 0
\end{aligned}
$$
이다.

$\varphi \in C_c^1(G_T)$이면 둘째 적분이 $0$이므로 $u$는 초깃값이 $u(\cdot, 0)$인 약한 해이다. 따라서 [[weak-solution-of-a-conservation-law|보존법칙의 약한 해]]의 (1)에 의해 같은 식이 $f$를 $u(\cdot, 0)$으로 바꾸어도 성립하고, $g = f - u(\cdot, 0)$은 위의 모든 $\varphi$에서 $\int_{\mathbb{R}} g(x)\varphi(x, 0)\,dx = 0$을 만족한다. $\psi \in C_c^1(\mathbb{R})$이면 $\varphi(x, 0) = \psi(x)$인 $\varphi$가 있으므로($\psi(x)$에 $t = 0$에서 $1$이고 $|t| \ge t_1$이면 $0$인 $t$의 함수를 곱한다) $\int_{\mathbb{R}} g\psi = 0$이다. $\psi(y) = \varrho_\varepsilon(x - y)$로 두면 $g$를 매끄럽게 한 함수 $g^{[\varepsilon]}$이 모든 점에서 $0$이고, 평행이동과 매끄럽게 하기의 (2)의 (iii)에 의해 모든 $\rho > 0$에서 $\int_{-\rho}^{\rho} |g| = 0$이다. 곧 $u(\cdot, 0)$은 $f$와 거의 같다.

**(2).** 단조 방법의 안정성의 (2)에 의해 $u_i$의 값은 $[m, M]$에 들므로 (가)가 성립한다. $k$가 실수이고 $0 \le \varphi \in C_c^1(G_T)$라 하자. $K$를 $|k| \le K$이게 잡는다. $Q_k$를 [[discrete-entropy-inequality|이산 엔트로피 부등식]]의 수치 엔트로피 유량이라 하고, 그 항목의 (4)를 $\varphi_j^n = \varphi(jh, n\tau) \ge 0$, $n_0 = 0$과 위의 $n_1$로 쓰면 $\varphi_j^0 = \varphi_j^{n_1} = 0$이므로
$$
\begin{aligned}
0 &\le \int_{t > 0} \Bigl(|u_i - k|\,D_2 \\
&\quad + Q_k\bigl(u_i(x, t), u_i(x + h, t)\bigr) \\
&\qquad \times D_1\Bigr)
\end{aligned}
$$
이다. 그 항목의 (3)의 (i)과 $q_F$의 립시츠 어림에 의해 $S$에서
$$
\begin{aligned}
&\bigl|Q_k\bigl(u_i(x, t), u_i(x + h, t)\bigr) \\
&\qquad - q_F(u(x, t), k)\bigr| \\
&\le \Lambda_2|u_i(x + h, t) - u_i(x, t)| \\
&\quad + \Lambda|u_i(x, t) - u(x, t)|
\end{aligned}
$$
이고 $\bigl||u_i - k| - |u - k|\bigr| \le |u_i - u|$이다. (1)과 같이 극한을 잡으면
$$
\begin{aligned}
&\int_{G_T} \bigl(|u - k|\,\partial_2\varphi \\
&\qquad + q_F(u, k)\,\partial_1\varphi\bigr) \ge 0
\end{aligned}
$$
이다. $k$와 $\varphi$는 임의이므로 $u$는 엔트로피 해이다.
:::

## 예시와 반례

:::example[극한이 엔트로피 해가 아닌 약한 해]
버거스 방정식에서 $a + b \ge 0$이면 $\mathsf{g}(a, b) = \frac{1}{2}a^2$, 아니면 $\frac{1}{2}b^2$인 유량을 씁시다. $x < 0$에서 $f = -1$, $x \ge 0$에서 $f = 1$이면 모든 경계에서 유량이 $\frac{1}{2}$이고 모든 $h$와 $r$에서 수치해는 $u_h(x, t) = f(x)$입니다. 수치해의 열은 $u(x, t) = f(x)$로 모이고, (1)대로 이것은 약한 해입니다. 멈춘 도약의 양쪽에서 유량이 $\frac{1}{2}$로 같으므로 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]과도 맞습니다.

그러나 [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]의 (4)에 의해 올라가는 도약은 엔트로피 해에 있을 수 없습니다. 이 유량의 방법은 단조가 아니므로 (2)와 어긋나지 않습니다. 수치해가 모이는 것을 확인했더라도 어느 해로 모였는지는 따로 따져야 합니다.
:::

:::counterexample[격자비를 정해 두지 않을 때]
$F$가 상수함수 $0$이면 보존법칙은 $\partial_2 u = 0$이고, 초깃값이 $f$인 해는 시각에 따라 변하지 않습니다. 랙스–프리드릭스 유량을 쓰면 점화식은
$$
u_j^{n+1} = \tfrac{1}{2}\bigl(u_{j-1}^n + u_{j+1}^n\bigr)
$$
입니다. $f(x) = \cos x$이면 $u_j^0 = \gamma_h\cos\bigl((j + \tfrac{1}{2})h\bigr)$이고($\gamma_h = \frac{2}{h}\sin\frac{h}{2}$), 삼각함수의 덧셈정리에서 $u_j^n = (\cos h)^n u_j^0$입니다.

$\tau = h^2$으로 잡읍시다. 시각 $t$까지의 걸음 수는 약 $t/h^2$이고 $(\cos h)^{t/h^2}$은 $h \to 0$일 때 $e^{-t/2}$로 갑니다. 그래서 수치해는 $e^{-t/2}\cos x$로 모입니다. 이것은 $\partial_2 u = 0$의 약한 해가 아닙니다. 수치해는 고르게 유계이고 모이지만, 격자비 $\tau/h = h$가 $0$으로 가고 그에 따라 유량의 퍼짐 계수 $\frac{1}{2r}$이 한없이 커졌습니다. 하나의 $r$과 하나의 $\mathsf{g}$를 정해 둔다는 가정이 깨졌습니다.
:::

## 확인 질문

:::check[증명에서 $\mathsf{g}(a, a) = F(a)$는 어디에 쓰였는가?]
$|\mathsf{g}(a, b) - F(a)| = |\mathsf{g}(a, b) - \mathsf{g}(a, a)| \le \Lambda_2|b - a|$를 얻는 데 쓰였습니다. 이 조건이 없으면 극한에서 $F(u)$가 아니라 $\mathsf{g}(u, u)$가 나오고, 수치해는 유량함수가 $\mathsf{g}(s, s)$인 다른 방정식을 풀게 됩니다.
:::

:::check[점화식이 두 경계의 유량의 차라는 것은 어디에 쓰였는가?]
시험함수를 곱해 더한 뒤 번호를 옮겨 차분을 $\varphi$로 넘기는 데 쓰였습니다. 점화식에 두 유량의 차가 아닌 항이 남아 있으면 그 항의 차분은 $\varphi$로 넘어가지 않습니다. 수치해가 뛰는 곳에서는 이웃한 두 값의 차가 $h$와 함께 작아지지 않으므로, 그런 항이 극한에서 사라진다고 말할 수 없습니다.
:::
