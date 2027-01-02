---
title: 투영법의 오차
title_en: Error of the Projection Method
aliases: [코린 투영법의 오차, 투영법의 일차 정확도, 분할 오차, error of the Chorin projection method, first-order convergence of the projection method, splitting error]
kind: theorem
field: numerical-analysis
msc: ["65M12", "65M15", "76D05"]
level: grad
summary: "참해가 매끄러우면 주기 상자에서 코린의 투영법으로 구한 속도의 오차가 시각의 간격에 비례함을 상수까지 적어 증명한다. 임시 속도를 참해가 아니라 참해에 압력의 기울기를 조금 더한 것과 견주면 압력의 항이 없어진다. 압력의 기울기는 시각에 걸친 제곱평균으로 간격의 제곱근만큼 가깝다."
requires: [chorin-projection-method, incompressible-navier-stokes-equations, taylor-theorem]
proof: full
sources:
  - ref: maeda-soga-chorin-projection
    loc: "1절 (p.3), 정리 3.1 (p.15), 5절 (p.38)"
    checked: original
    note: "출처는 1절에서 앞선 결과를 정리하면서, 시각만 나눈 투영법에서 시각의 간격에 비례하는 오차의 어림이 점착 조건에 대해서도 알려져 있다고 적는다. 정리 3.1은 자리까지 나눈 꼴에서, 두 간격을 함께 줄일 때 매끄러운 해에 대한 오차가 자리의 간격의 네제곱근으로 눌린다는 것이다. 5절은 주기 경계 조건에서 시각의 간격을 자리의 간격의 제곱에 비례하게 줄이면 오차가 자리의 간격의 제곱에 비례하는 것으로 나아진다고 적는다. 시각의 간격으로 재면 (1)과 같은 차수이다. 이 항목은 자리를 나누지 않은 주기 상자를 다룬다. 진술의 상수와 증명은 이 사이트에서 썼다."
  - ref: rosilho-de-souza-projection-methods
    loc: "5.3절, 식 (5.3), 5.3.1절 (p.58)"
    checked: original
    note: "출처는 테일러–그린 소용돌이로 투영법의 수렴 차수를 잰다. 예 '네 소용돌이에서 잰 오차'와 같은 흐름이고 같은 쓰임이다. 출처의 방법은 압력을 걸음마다 고쳐 쓰고 속도가 이차의 정확도를 갖는 꼴이라 이 항목의 방법과 다르다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $2$나 $3$, $\nu > 0$, $T > 0$이다. $Q$, $X$, $V$, $\mathbb{P}$, $b$, $\widetilde{u}^{m+1}$, $u^{m+1}$, $\phi^{m+1}$은 [[chorin-projection-method|코린의 투영법]]의 것이다.

**참해에 대한 가정.** $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}^n$과 $p : \mathbb{R}^n \times [0, T] \to \mathbb{R}$는 힘이 $f$인 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 주기해이고, 시각마다 $u$의 $Q$ 위의 평균이 $0$이다. $u$의 $x$에 대한 이계까지의 편도함수, $\partial_tu$, $\partial_t^2u$, $p$의 $x$에 대한 삼계까지의 편도함수가 모두 있고 $\mathbb{R}^n \times [0, T]$에서 연속이다. $\mathbb{R}^n \times [0, T]$에서 다음 양의 최댓값을 쓴다.

- $|u|$, $|\partial_tu|$, $|\partial_t^2u|$의 최댓값을 차례로 $A_0$, $A_1$, $A_2$라 한다.
- $|Du|$의 최댓값을 $G$, $\bigl(\sum_{i,j}(\partial_i\partial_jp)^2\bigr)^{1/2}$의 최댓값을 $L$, $|\operatorname{grad}\operatorname{lap}p|$의 최댓값을 $A_3$이라 한다.

$M$이 자연수이고 $k = T/M$, $t_m = mk$이다. $u^0 = u(\cdot, 0)$, $f^m = f(\cdot, t_m)$으로 두고 투영법을 쓴다. $\Lambda = G + TL$이고
$$
\begin{aligned}
K &= (2\pi)^{n/2}\Bigl(\frac{A_2}{2} + GA_1 \\
&\qquad + LA_0 + \nu A_3\Bigr)
\end{aligned}
$$
로 둔다. 이 수들은 $k$에 따르지 않는다.

다음이 성립한다.

1. (**속도의 오차는 $k$에 비례한다**) $0 \le m \le M$인 모든 $m$에서
   $$
   \begin{aligned}
   &\lVert u^m - u(\cdot, t_m) \rVert \\
   &\quad \le Kt_m\exp(\Lambda t_m)\,k
   \end{aligned}
   $$
   이다.
2. (임시 속도) $0 \le m \le M - 1$인 모든 $m$에서
   $$
   \begin{aligned}
   &\bigl\lVert \widetilde{u}^{m+1} - u(\cdot, t_{m+1}) \\
   &\qquad - k\operatorname{grad}p(\cdot, t_{m+1}) \bigr\rVert \\
   &\quad \le Kt_{m+1}\exp(\Lambda t_{m+1})\,k
   \end{aligned}
   $$
   이다.
3. (**압력의 기울기**) $k$에 따르지 않는 수 $C$가 있어
   $$
   \begin{aligned}
   &k\sum_{m=1}^{M}\lVert \operatorname{grad}\phi^m - \operatorname{grad}p(\cdot, t_m) \rVert^2 \\
   &\quad \le Ck
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be $2$ or $3$, $\nu > 0$ and $T > 0$. The notation $Q$, $X$, $V$, $\mathbb{P}$, $b$, $\widetilde{u}^{m+1}$, $u^{m+1}$, $\phi^{m+1}$ is that of Chorin's projection method.

**Assumption on the exact solution.** Let $(u, p)$ on $\mathbb{R}^n \times [0, T]$ be a periodic solution of the incompressible Navier–Stokes equations with force $f$, and let $u$ have mean $0$ over $Q$ at each time. The partial derivatives of $u$ in $x$ up to order two, $\partial_tu$, $\partial_t^2u$ and the partial derivatives of $p$ in $x$ up to order three exist and are continuous. Let $A_0$, $A_1$, $A_2$ be the maxima of $|u|$, $|\partial_tu|$, $|\partial_t^2u|$, $G$ the maximum of $|Du|$, $L$ that of $(\sum_{i,j}(\partial_i\partial_jp)^2)^{1/2}$ and $A_3$ that of $|\operatorname{grad}\operatorname{lap}p|$.

Let $M$ be a natural number, $k = T/M$, $t_m = mk$, and apply the projection method with $u^0 = u(\cdot, 0)$ and $f^m = f(\cdot, t_m)$. Put $\Lambda = G + TL$ and $K = (2\pi)^{n/2}(\tfrac{A_2}{2} + GA_1 + LA_0 + \nu A_3)$. These numbers do not depend on $k$.

1. (The velocity error is proportional to $k$) $\lVert u^m - u(\cdot, t_m) \rVert \le Kt_m\exp(\Lambda t_m)\,k$ for $0 \le m \le M$.
2. (Tentative velocity) $\lVert \widetilde{u}^{m+1} - u(\cdot, t_{m+1}) - k\operatorname{grad}p(\cdot, t_{m+1}) \rVert \le Kt_{m+1}\exp(\Lambda t_{m+1})\,k$ for $0 \le m \le M - 1$.
3. (Pressure gradient) There is $C$ independent of $k$ with $k\sum_{m=1}^{M}\lVert \operatorname{grad}\phi^m - \operatorname{grad}p(\cdot, t_m) \rVert^2 \le Ck$.
:::

## 직관

첫째 단계는 압력을 빼먹습니다. 그래서 임시 속도는 한 걸음마다 $k\operatorname{grad}p$만큼 참해에서 벗어납니다. 이것을 오차로 세면 걸음마다 $k$만큼이고, $T/k$걸음을 더하면 크기가 $1$인 오차가 됩니다. 벗어난 방향이 속도와 직교한다는 것을 쓰면 조금 낫습니다. 걸음마다 제곱으로 $k^2$만큼 쌓이므로 제곱의 합이 $k$, 오차는 $\sqrt k$가 됩니다. 그래도 계산에서 보이는 $k$에는 못 미칩니다.

이 벗어남은 잘못이 아니라 방법이 뜻한 대로의 결과입니다. 둘째 단계가 바로 그만큼을 걷어 내기 때문입니다. 그러니 임시 속도는 $u$가 아니라 $u + k\operatorname{grad}p$와 견주어야 합니다. 그러면 빠진 압력이 정확히 채워지고, 걸음마다 새로 생기는 어긋남은 $k^2$만 남습니다. 투영하면 더해 둔 기울기는 사라지므로 얻은 어림이 그대로 $u^{m+1}$의 오차가 됩니다.

압력은 사정이 다릅니다. $\phi$는 임시 속도에서 걷어 낸 기울기를 $k$로 나눈 것입니다. 속도의 오차가 $k$의 크기라도 $k$로 나누면 작다는 보장이 없습니다. 에너지의 등식에 남아 있는 항을 모두 더해야 (3)의 제곱평균의 어림이 나옵니다.

## 증명

:::idea
$W = u(\cdot, t_{m+1}) + k\operatorname{grad}p(\cdot, t_{m+1})$을 첫째 단계의 식에 넣고 남는 것을 센다. $\widetilde{u}^{m+1} - W$로 시험하면 대류항은 $0$이고, 남은 것은 $k$와 지금의 오차로 눌린다.
:::

:::hint
$\mathbb{P}(\widetilde{u}^{m+1} - W) = u^{m+1} - u(\cdot, t_{m+1})$이다.
:::

:::hint
$(u^m \cdot \nabla)W$와 $(U \cdot \nabla)U$의 차에서 $u^m$은 참해와 오차의 합으로 나누어라. $U = u(\cdot, t_{m+1})$이다.
:::

:::proof
**한 걸음의 식.** $m$을 정하고 $U = u(\cdot, t_{m+1})$, $P = p(\cdot, t_{m+1})$, $W = U + k\operatorname{grad}P$, $\widetilde{u} = \widetilde{u}^{m+1}$로 쓴다. $e^m = u^m - u(\cdot, t_m)$, $\widetilde{e} = \widetilde{u} - W$로 둔다. 코린의 투영법의 (4)의 (i), (ii)에 의해 $U$와 $u(\cdot, t_m)$은 $V$의, $W$는 $X$의 원소를 주고 $\mathbb{P}W = U$이다. 따라서
$$
\mathbb{P}\widetilde{e} = e^{m+1} \qquad (\mathrm{C})
$$
이다. 시각의 나머지를
$$
\rho = \frac{U - u(\cdot, t_m)}{k} - \partial_tu(\cdot, t_{m+1})
$$
이라 하자. 점 $x$와 단위벡터 $a$마다 함수 $t \to \langle u(x, t), a \rangle$에 [[taylor-theorem|테일러 정리]]의 (4)를 쓰면 $|\langle \rho(x), a \rangle| \le \tfrac{k}{2}A_2$이므로 $|\rho| \le \tfrac k2A_2$이다.

방정식에서 $\partial_tu + (u \cdot \nabla)u - \nu\operatorname{lap}u + \operatorname{grad}p = f$이므로
$$
\begin{aligned}
&\frac{W - u(\cdot, t_m)}{k} + (u^m \cdot \nabla)W \\
&\quad - \nu\operatorname{lap}W = f^{m+1} - r
\end{aligned}
$$
이다. 여기서
$$
\begin{aligned}
-r &= \rho + \bigl((u^m - U) \cdot \nabla\bigr)U \\
&\quad + k(u^m \cdot \nabla)\operatorname{grad}P \\
&\quad - \nu k\operatorname{lap}\operatorname{grad}P
\end{aligned}
$$
이다. $\tfrac1k(W - u(\cdot, t_m))$에서 나온 $\operatorname{grad}P$가 방정식의 압력과 맞아 없어진 것이다. $v \in X$와 내적한다. $(u^m \cdot \nabla)W$와 $v$의 내적은 같은 항목의 (4)의 (iii)에 의해 $b(u^m, W, v)$이다. $W$는 두 번 연속미분가능한 주기 벡터장이므로 부분적분에 의해 $-\langle \operatorname{lap}W, v \rangle = \langle \mathsf{D}W, \mathsf{D}v \rangle$이 $v \in \mathcal{E}$에서 성립하고, 연속이므로 $v \in X$에서도 성립한다. 첫째 단계의 식에서 빼면 모든 $v \in X$에서
$$
\begin{aligned}
&\frac1k\langle \widetilde{e} - e^m, v \rangle + b(u^m, \widetilde{e}, v) \\
&\quad + \nu\langle \mathsf{D}\widetilde{e}, \mathsf{D}v \rangle = \langle r, v \rangle
\end{aligned} \qquad (\mathrm{D})
$$
이다.

**나머지의 크기.** $a \in V$와 연속미분가능한 주기 벡터장 $z$에서 $\lVert (a \cdot \nabla)z \rVert$는 $|Dz|$의 최댓값과 $\lVert a \rVert$의 곱 이하이다. $u^m - U = e^m + (u(\cdot, t_m) - U)$이고 $|u(\cdot, t_m) - U| \le kA_1$이므로
$$
\begin{aligned}
&\lVert ((u^m - U) \cdot \nabla)U \rVert \\
&\quad \le G\lVert e^m \rVert + (2\pi)^{n/2}kGA_1
\end{aligned}
$$
이다. $u^m = e^m + u(\cdot, t_m)$이므로
$$
\begin{aligned}
&k\lVert (u^m \cdot \nabla)\operatorname{grad}P \rVert \\
&\quad \le kL\lVert e^m \rVert + (2\pi)^{n/2}kLA_0
\end{aligned}
$$
이다. 나머지 두 항을 더하고 $k \le T$를 쓰면
$$
\lVert r \rVert \le \Lambda\lVert e^m \rVert + kK \qquad (\mathrm{E})
$$
이다.

**(1)과 (2).** (D)에 $v = \widetilde{e}$를 넣으면 코린의 투영법의 (1)에 의해 $b$의 항이 $0$이고
$$
\begin{aligned}
\lVert \widetilde{e} \rVert^2 &\le \langle e^m, \widetilde{e} \rangle + k\langle r, \widetilde{e} \rangle \\
&\le (\lVert e^m \rVert + k\lVert r \rVert)\lVert \widetilde{e} \rVert
\end{aligned}
$$
이다. 따라서 (C)와 (E)에 의해
$$
\begin{aligned}
\lVert e^{m+1} \rVert &\le \lVert \widetilde{e} \rVert \\
&\le (1 + k\Lambda)\lVert e^m \rVert + k^2K
\end{aligned}
$$
이다. $e^0 = 0$이므로 $m$에 대한 귀납으로, $m \ge 1$에서 $\lVert e^m \rVert$과 바로 앞 걸음의 $\lVert \widetilde{e} \rVert$는 모두
$$
\begin{aligned}
&k^2K\sum_{l=0}^{m-1}(1 + k\Lambda)^l \\
&\quad \le k^2Km\exp(\Lambda mk)
\end{aligned}
$$
이하이다. $mk = t_m$이다. $m = 0$이면 (1)의 양쪽이 $0$이다.

**(3).** $\widetilde{e} - \mathbb{P}\widetilde{e} = \widetilde{u} - u^{m+1} - k\operatorname{grad}P$이고 $\widetilde{u} - u^{m+1} = k\operatorname{grad}\phi^{m+1}$이므로
$$
\begin{aligned}
&k^2\lVert \operatorname{grad}\phi^{m+1} - \operatorname{grad}P \rVert^2 \\
&\quad = \lVert \widetilde{e} \rVert^2 - \lVert e^{m+1} \rVert^2
\end{aligned}
$$
이다. $E = KT\exp(\Lambda T)$로 두면 $\lVert e^m \rVert \le Ek$이고 (E)에 의해 $\lVert r \rVert \le (\Lambda E + K)k$이다. $E' = \Lambda E + K$로 쓰면
$$
\begin{aligned}
\lVert \widetilde{e} \rVert^2 &\le (\lVert e^m \rVert + k\lVert r \rVert)^2 \\
&\le \lVert e^m \rVert^2 + 2EE'k^3 + E'^2k^4
\end{aligned}
$$
이다. $m = 0, \dots, M - 1$에 걸쳐 더하면 $\lVert e^m \rVert^2$의 항은 이어 지워지고 $e^0 = 0$이므로
$$
\begin{aligned}
&\sum_{m=1}^{M}k^2\lVert \operatorname{grad}\phi^m - \operatorname{grad}p(\cdot, t_m) \rVert^2 \\
&\quad \le M(2EE' + TE'^2)k^3
\end{aligned}
$$
이다. $Mk = T$이므로 $k$로 나누면 $C = T(2EE' + TE'^2)$이다.
:::

## 예시와 반례

:::example[네 소용돌이에서 잰 오차]
$n = 2$, $\nu = 0.05$, $T = 1$, $f = 0$이고 $u(x, 0) = (\sin x_1\cos x_2, -\cos x_1\sin x_2)$라 합시다. 참해는 이 벡터장에 $\exp(-2\nu t)$를 곱한 것입니다. 자리를 푸리에 계수로 다루어 $k$의 오차만 보이게 계산했습니다. $t = 1$에서 잰 값이고 반올림했습니다. 참해의 노름은 $4.02$입니다.

| $k$ | $u^M$의 오차 | $\widetilde{u}^M$의 오차 |
|---|---|---|
| $1/20$ | $0.0886$ | $0.151$ |
| $1/40$ | $0.0454$ | $0.0774$ |
| $1/80$ | $0.0230$ | $0.0392$ |
| $1/160$ | $0.0116$ | $0.0197$ |

$k$를 반으로 줄이면 두 열이 모두 약 반이 됩니다. 둘째 열은 (2)의 $k\operatorname{grad}p$가 더 들어 있어 첫째 열보다 큽니다.

이 해에서 $A_0 = 1$, $G = L = \sqrt2$, $A_3 = 2\sqrt2$이므로 (1)의 상한은 $t = 1$에서 약 $181k$입니다. 잰 오차는 약 $1.8k$입니다. 정리는 $k$에 비례한다는 것을 보장할 뿐이고, 상수는 실제보다 훨씬 큽니다.
:::

:::example[정상인 흐름에 남는 오차]
시각에 따르지 않는 해에서는 $A_1 = A_2 = 0$입니다. 그래도 $K$에는 $LA_0 + \nu A_3$이 남습니다. 압력이 상수가 아니면 한 단계를 둘로 나눈 것 자체가 걸음마다 오차를 만들 수 있다는 뜻입니다. 압력이 상수이면 $L = A_3 = 0$이므로 $K = 0$이고, 투영법이 정확한 답을 그대로 지킵니다. 예를 들어 $u = (\sin x_2, 0)$이고 $f = \nu(\sin x_2, 0)$이면 $(u \cdot \nabla)u = 0$이라 압력이 상수이고, $u^m = u$입니다.
:::

:::counterexample[압력의 어림은 점마다 말하지 않는다]
(3)은 시각에 걸친 평균입니다. 여기서 시각 하나를 떼어 내면 $k\lVert \operatorname{grad}\phi^m - \operatorname{grad}p(\cdot, t_m) \rVert^2 \le Ck$, 곧 그 차가 $\sqrt{C}$ 이하라는 것뿐이고 $0$으로 간다는 말이 되지 않습니다. 시각마다 작다는 것을 보이려면 해가 더 매끄럽다는 가정과 걸음 사이의 차에 대한 어림이 더 필요합니다.
:::

## 확인 질문

:::check[증명에서 벽이 없다는 것은 어디에 쓰였는가?]
$W = U + k\operatorname{grad}P$를 시험 공간 $X$의 원소로 본 곳입니다. 벽이 있으면 임시 속도는 벽에서 $0$인데 $W$는 벽에서 $k\operatorname{grad}P$라 $0$이 아닙니다. 그래서 $\widetilde{u} - W$로 시험할 수 없고, 벽의 값을 고치는 일이 더 필요합니다.
:::

:::check[$T$를 고정하고 $\nu$를 $0$으로 보내면 (1)의 상한은 어떻게 되는가?]
$\nu A_3$은 없어지지만 나머지는 해의 도함수의 크기로 정해집니다. 그 크기가 $\nu$와 상관없이 눌리면 상한도 눌립니다. 점성이 작을수록 도함수가 커지는 흐름에서는 $\exp(GT)$가 아주 커져서 상한이 쓸모없어질 수 있습니다.
:::
