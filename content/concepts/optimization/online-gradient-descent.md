---
title: 온라인 경사하강법
title_en: Online Gradient Descent
aliases: [온라인 부분기울기법, 온라인 볼록 최적화, 후회, OGD, online subgradient descent, online convex optimization, regret]
kind: theorem
field: optimization
msc: ["68Q32", "90C25", "68W27"]
level: undergrad
summary: 시각마다 달라지는 볼록함수의 값을 모르는 채 점을 고르고, 값을 안 뒤에 부분기울기의 반대쪽으로 한 걸음 옮겨 사영한다. 이렇게 잃은 것의 합은 한 점에 머물렀을 때의 합보다 시행 횟수의 제곱근에 비례하는 만큼만 크다. 함수가 모두 강볼록이면 그 차이는 로그에 비례하는 수 이하이다.
requires: [subgradient, projection-onto-a-closed-convex-set, strongly-convex-function, convex-function, projected-subgradient-method, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, telescoping-sum, natural-logarithm, laws-of-logarithm, square-root-exists, recursion-theorem]
proof: full
sources:
  - ref: hazan-online-convex-optimization
    loc: "3.1 Online Gradient Descent, Algorithm 8 과 Theorem 3.1 pp.42–44, 3.3.1 Online gradient descent for strongly convex functions, Theorem 3.3 pp.46–47"
    checked: original
    note: "규칙과 한 걸음의 부등식이 같다. (4)는 Theorem 3.1, (5)는 Theorem 3.3 이다. 출처의 Algorithm 8 도 부분기울기를 쓰고 그것을 그래디언트의 기호로 적는다. 출처는 견줄 점을 합의 최소점으로 두고, 여기서는 K 의 모든 점과 견준다."
  - ref: orabona-online-learning
    loc: "2.1.2 Online Gradient Descent, Lemma 2.12 와 Theorem 2.13 pp.13–14, 식 (2.1) p.15, 2.2.2 Analysis with Subgradients pp.19–20, 4.1.2 Online Subgradient Descent for Strongly Convex Losses, Theorem 4.7 과 Corollary 4.8 pp.37–38"
    checked: original
    note: "(1)은 Lemma 2.12, (2)는 Theorem 2.13 의 걸음이 일정한 경우, (3)은 식 (2.1), (5)는 Corollary 4.8 이다. 견줄 점이 아무 점이어도 된다는 것과 (2)에서 유계일 필요가 없다는 것도 출처 p.14 와 같다."
  - ref: liang-statistical-learning-theory
    loc: "5.4절 Follow the leader (FTL), Example 28 (p.151)"
    checked: original
    note: "예시 '평균을 쫓아가기'는 이 예와 같은 대상이다. 출처는 앞의 함수들의 합의 최소점을 따르는 방법으로 평균을 얻고, 여기서는 걸음 1/t 의 온라인 경사하강법으로 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$과 $T$는 자연수이고 $\mathbb{R}^n$에는 표준내적과 그 노름을 준다. $K \subseteq \mathbb{R}^n$은 공집합이 아닌 닫힌 볼록집합이고, $\operatorname{near}_K(x)$는 $K$에서 $x$에 가장 가까운 점이다([[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]). $f_1, \dots, f_T : K \to \mathbb{R}$는 볼록함수이고, $\partial f_t(w)$는 $f_t$의 $w$에서의 [[subgradient|부분기울기]] 전체의 집합이다.

**온라인 경사하강법.** $w_1 \in K$와 양수 $\eta_1, \dots, \eta_T$가 주어지고, $t = 1, \dots, T$에서
$$
\begin{aligned}
z_t &\in \partial f_t(w_t), \\
w_{t+1} &= \operatorname{near}_K(w_t - \eta_tz_t)
\end{aligned}
$$
일 때, 이것을 $f_1, \dots, f_T$의 **온라인 경사하강법**(online gradient descent)의 열이라 하고 $\eta_t$를 걸음이라 한다. 그런 $z_t$가 있다는 것은 가정의 일부이다. $w_t$는 $f_1, \dots, f_{t-1}$의 부분기울기만으로 정해진다. $u \in K$에 대하여
$$
\begin{aligned}
&\operatorname{Regret}_T(u) \\
&\quad = \sum_{t=1}^{T} \bigl(f_t(w_t) - f_t(u)\bigr)
\end{aligned}
$$
를 $u$에 대한 **후회**(regret)라 한다.

다음이 성립한다. 온라인 경사하강법의 열이 주어져 있고, $G > 0$이 실수이며 모든 $t$에서 $\lVert z_t \rVert \le G$라 하자. (3)과 (4)에서는 $D > 0$이 실수이고 모든 $x, x' \in K$에서 $\lVert x - x' \rVert \le D$라 하자.

1. (한 걸음) 모든 $u \in K$와 $1 \le t \le T$에서
   $$
   \begin{aligned}
   &\langle z_t, w_t - u \rangle \\
   &\quad \le \frac{\lVert w_t - u \rVert^2 - \lVert w_{t+1} - u \rVert^2}{2\eta_t} \\
   &\qquad + \frac{\eta_t}{2}\lVert z_t \rVert^2
   \end{aligned}
   $$
   이다.
2. (일정한 걸음) 모든 $t$에서 $\eta_t = \eta$이면 모든 $u \in K$에서
   $$
   \operatorname{Regret}_T(u) \le \frac{\lVert w_1 - u \rVert^2}{2\eta} + \frac{\eta G^2T}{2}
   $$
   이다. $K$가 유계일 필요는 없다.
3. ($T$를 알 때) 모든 $t$에서 $\eta_t = \tfrac{D}{G\sqrt{T}}$이면 모든 $u \in K$에서 $\operatorname{Regret}_T(u) \le DG\sqrt{T}$이다.
4. (줄어드는 걸음) 모든 $t$에서 $\eta_t = \tfrac{D}{G\sqrt{t}}$이면 모든 $u \in K$에서 $\operatorname{Regret}_T(u) \le \tfrac{3}{2}DG\sqrt{T}$이다.
5. (강볼록 함수) $\lambda > 0$이고 모든 $f_t$가 $\lambda$-[[strongly-convex-function|강볼록]]이며 모든 $t$에서 $\eta_t = \tfrac{1}{\lambda t}$이면, 모든 $u \in K$에서
   $$
   \operatorname{Regret}_T(u) \le \frac{G^2}{2\lambda}(1 + \ln T)
   $$
   이다.
:::

:::english
Let $n$ and $T$ be natural numbers and give $\mathbb{R}^n$ the standard inner product and its norm. Let $K \subseteq \mathbb{R}^n$ be a nonempty closed convex set and $\operatorname{near}_K(x)$ the point of $K$ nearest to $x$. Let $f_1, \dots, f_T : K \to \mathbb{R}$ be convex functions and $\partial f_t(w)$ the set of subgradients of $f_t$ at $w$.

**Online gradient descent.** Let $w_1 \in K$ and positive numbers $\eta_1, \dots, \eta_T$ be given, and for $t = 1, \dots, T$ let
$$
\begin{aligned}
z_t &\in \partial f_t(w_t), \\
w_{t+1} &= \operatorname{near}_K(w_t - \eta_tz_t).
\end{aligned}
$$
This is called a sequence of *online gradient descent* for $f_1, \dots, f_T$ with steps $\eta_t$. The existence of the $z_t$ is part of the assumption. The point $w_t$ is determined by the subgradients of $f_1, \dots, f_{t-1}$ alone. For $u \in K$,
$$
\begin{aligned}
&\operatorname{Regret}_T(u) \\
&\quad = \sum_{t=1}^{T} \bigl(f_t(w_t) - f_t(u)\bigr)
\end{aligned}
$$
is the *regret* with respect to $u$.

The following hold. Suppose a sequence of online gradient descent is given, $G > 0$ is real and $\lVert z_t \rVert \le G$ for every $t$. In (3) and (4) suppose $D > 0$ is real and $\lVert x - x' \rVert \le D$ for all $x, x' \in K$.

1. (One step) For all $u \in K$ and $1 \le t \le T$,
   $$
   \begin{aligned}
   &\langle z_t, w_t - u \rangle \\
   &\quad \le \frac{\lVert w_t - u \rVert^2 - \lVert w_{t+1} - u \rVert^2}{2\eta_t} \\
   &\qquad + \frac{\eta_t}{2}\lVert z_t \rVert^2.
   \end{aligned}
   $$
2. (Constant step) If $\eta_t = \eta$ for every $t$, then for every $u \in K$
   $$
   \operatorname{Regret}_T(u) \le \frac{\lVert w_1 - u \rVert^2}{2\eta} + \frac{\eta G^2T}{2}.
   $$
   The set $K$ need not be bounded.
3. ($T$ known) If $\eta_t = \tfrac{D}{G\sqrt{T}}$ for every $t$, then $\operatorname{Regret}_T(u) \le DG\sqrt{T}$ for every $u \in K$.
4. (Decreasing steps) If $\eta_t = \tfrac{D}{G\sqrt{t}}$ for every $t$, then $\operatorname{Regret}_T(u) \le \tfrac{3}{2}DG\sqrt{T}$ for every $u \in K$.
5. (Strongly convex functions) If $\lambda > 0$, every $f_t$ is $\lambda$-strongly convex and $\eta_t = \tfrac{1}{\lambda t}$ for every $t$, then for every $u \in K$
   $$
   \operatorname{Regret}_T(u) \le \frac{G^2}{2\lambda}(1 + \ln T).
   $$
:::

## 직관

날마다 물건의 값을 먼저 적어 내고, 저녁에야 그날의 손해가 어떤 함수였는지 듣는다고 합시다. 함수는 날마다 다르고 규칙도 없습니다. 할 수 있는 일은 오늘의 함수가 가리키는 내리막 쪽으로 내일의 값을 조금 옮기는 것뿐입니다. 그렇게만 해도 "처음부터 한 값만 고집했더라면"의 가장 좋은 경우보다 많이 지지 않습니다.

까닭은 거리에 있습니다. 어느 날 $u$보다 많이 잃었다면, 그날의 내리막은 $u$ 쪽을 향하고 걸음이 너무 크지 않으면 한 걸음 옮긴 점은 $u$에 그만큼 가까워집니다. 거리의 제곱은 처음에 $D^2$ 이하였고 $0$보다 작아질 수 없으니, 많이 지는 날이 끝없이 이어질 수 없습니다. 걸음이 유한한 탓에 생기는 오차가 날마다 $\eta G^2/2$씩 쌓입니다.

걸음이 크면 쌓이는 오차가 크고, 작으면 $u$로 가는 데 오래 걸립니다. 둘을 맞춘 것이 $D/(G\sqrt{T})$입니다. 함수가 늘 같으면 [[projected-subgradient-method|사영 부분기울기법]]이 되고, 후회를 $T$로 나눈 것이 그곳의 평균점의 오차입니다.

함수가 강볼록이면 $u$에서 먼 점에서는 이차함수만큼 더 잃습니다. 이 여분이 거리의 항을 모두 지워 주어 로그만 남습니다.

## 증명

:::idea
사영은 $K$의 점 $u$까지의 거리를 늘리지 않으므로 $\lVert w_{t+1} - u \rVert^2$을 전개해 한 걸음의 부등식을 얻는다. 부분기울기의 정의로 후회를 내적의 합으로 누르고, 거리의 제곱의 차를 걸음에 맞추어 더한다.
:::

:::hint
걸음이 $t$에 따라 줄면 거리의 항의 합은 망원 합이 아닙니다. $\lVert w_t - u \rVert^2$끼리 모아 계수 $\tfrac{1}{2\eta_t} - \tfrac{1}{2\eta_{t-1}}$을 봅시다.
:::

:::hint
$\tfrac{1}{\sqrt{t}} \le 2(\sqrt{t} - \sqrt{t - 1})$이고, $t \ge 2$이면 $\tfrac{1}{t} \le \ln t - \ln(t - 1)$입니다.
:::

:::proof
$u \in K$를 잡고 $b_t = \lVert w_t - u \rVert^2$이라 하자($1 \le t \le T + 1$).

**(1).** $\operatorname{near}_K(u) = u$이므로 닫힌 볼록집합으로의 사영의 (3)에 의해
$$
\begin{aligned}
b_{t+1} &\le \lVert w_t - \eta_tz_t - u \rVert^2 \\
&= b_t - 2\eta_t\langle z_t, w_t - u \rangle + \eta_t^2\lVert z_t \rVert^2
\end{aligned}
$$
이다. $2\eta_t$로 나누어 정리한다.

**후회와 내적.** 부분기울기의 정의에 의해 $f_t(u) \ge f_t(w_t) + \langle z_t, u - w_t \rangle$이므로 $f_t(w_t) - f_t(u) \le \langle z_t, w_t - u \rangle$이다. (1)과 $\lVert z_t \rVert \le G$에 의해
$$
\begin{aligned}
&\operatorname{Regret}_T(u) \\
&\quad \le \sum_{t=1}^{T} \frac{b_t - b_{t+1}}{2\eta_t} + \frac{G^2}{2}\sum_{t=1}^{T} \eta_t
\end{aligned}
$$
이다. 이제 걸음마다 오른쪽의 두 합을 어림한다.

**(2)와 (3).** $\eta_t = \eta$이면 [[telescoping-sum|망원 합]]에 의해 첫 합은 $\tfrac{b_1 - b_{T+1}}{2\eta} \le \tfrac{b_1}{2\eta}$이고 둘째 합은 $\eta T$이므로 (2)이다. $b_1 \le D^2$이고 $\eta = \tfrac{D}{G\sqrt{T}}$이면 두 항은 모두 $\tfrac{1}{2}DG\sqrt{T}$ 이하이다.

**(4).** $\eta_1 \ge \eta_2 \ge \cdots$이고 모든 $t$에서 $0 \le b_t \le D^2$이므로
$$
\begin{aligned}
&\sum_{t=1}^{T} \frac{b_t - b_{t+1}}{2\eta_t} \\
&\quad = \frac{b_1}{2\eta_1} - \frac{b_{T+1}}{2\eta_T} \\
&\qquad + \sum_{t=2}^{T} b_t\Bigl(\frac{1}{2\eta_t} - \frac{1}{2\eta_{t-1}}\Bigr) \\
&\quad \le \frac{D^2}{2\eta_1} + D^2\sum_{t=2}^{T} \Bigl(\frac{1}{2\eta_t} - \frac{1}{2\eta_{t-1}}\Bigr) \\
&\quad = \frac{D^2}{2\eta_T} = \frac{1}{2}DG\sqrt{T}
\end{aligned}
$$
이다. 또 $\sqrt{t} - \sqrt{t-1} = \tfrac{1}{\sqrt{t} + \sqrt{t-1}} \ge \tfrac{1}{2\sqrt{t}}$이므로 $\sum_{t=1}^{T} \tfrac{1}{\sqrt{t}} \le 2\sqrt{T}$이고, 위의 부등식의 둘째 항은 $\tfrac{G^2}{2} \cdot \tfrac{D}{G} \cdot 2\sqrt{T} = DG\sqrt{T}$ 이하이다. 둘을 더한다.

**(5).** 부분기울기 항목의 (6)에 의해
$$
\begin{aligned}
&f_t(w_t) - f_t(u) \\
&\quad \le \langle z_t, w_t - u \rangle - \frac{\lambda}{2}b_t
\end{aligned}
$$
이다. $\tfrac{1}{2\eta_t} = \tfrac{\lambda t}{2}$이므로 (1)에 의해 오른쪽은
$$
\frac{\lambda}{2}\bigl((t - 1)b_t - tb_{t+1}\bigr) + \frac{G^2}{2\lambda t}
$$
이하이다. $t = 1, \dots, T$에서 더하면 첫 항의 합은 망원 합이고 $-\tfrac{\lambda}{2}Tb_{T+1} \le 0$이다. $t \ge 2$이면 자연로그의 (6)에 의해 $\ln t - \ln(t - 1) = \ln\tfrac{t}{t-1} \ge 1 - \tfrac{t-1}{t} = \tfrac{1}{t}$이므로 $\sum_{t=1}^{T} \tfrac{1}{t} \le 1 + \ln T$이다.
:::

## 예시와 반례

:::example[구간 위의 일차함수]
$K = [-1, 1] \subseteq \mathbb{R}$이고 $f_t(w) = c_tw$이며 $c_t$가 $1$이나 $-1$이라 합시다. $z_t = c_t$이고 $D = 2$, $G = 1$입니다. (3)에 의해 $c_1, \dots, c_T$가 어떻게 주어지든 $\sum_t c_tw_t$는 $-|c_1 + \cdots + c_T|$보다 많아야 $2\sqrt{T}$만큼 큽니다. $u = 1$과 $u = -1$ 가운데 나은 쪽의 합이 $-|c_1 + \cdots + c_T|$이기 때문입니다.
:::

:::example[평균을 쫓아가기]
$K = \mathbb{R}^n$이고 $f_t(w) = \tfrac{1}{2}\lVert w - a_t \rVert^2$이면 $f_t$는 $1$-강볼록이고 $z_t = w_t - a_t$입니다. $\eta_t = \tfrac{1}{t}$로 두면 $w_{t+1} = (1 - \tfrac{1}{t})w_t + \tfrac{1}{t}a_t$이므로 $w_{t+1}$은 $a_1, \dots, a_t$의 평균입니다. $w_1$은 첫 걸음에서 잊힙니다. $w_1$과 모든 $a_t$의 노름이 $R$ 이하이면 $\lVert z_t \rVert \le 2R$이고 후회는 $2R^2(1 + \ln T)$ 이하입니다.
:::

:::counterexample[정답을 보고 나서 고르는 것과는 견주지 않는다]
후회는 한 점 $u$에 계속 머무르는 것과 견준 것입니다. 구간 위의 일차함수에서 날마다 $w = -c_t$를 고를 수 있었다면 합은 $-T$입니다. 공정한 동전으로 $c_t$를 정하면, $w_t$를 $c_t$를 모르고 정하는 어떤 방법도 평균이 $0$이므로, 날마다 가장 좋은 점을 고른 것과의 차이는 평균 $T$입니다. 그 차이를 $\sqrt{T}$쯤으로 막을 수는 없습니다.
:::

:::counterexample[볼록하지 않으면]
$K = [0, 3]$이고 모든 $t$에서 $f_t(w) = \min\{w,\ 5 - 2w\}$라 합시다. 볼록함수가 아닙니다. $w_1 = 1$에서 출발해 그 점의 미분계수 $1$을 부분기울기 대신 쓰면 점은 왼쪽으로만 가고, 모든 $t$에서 $f_t(w_t) = w_t \ge 0$입니다. 그런데 $f_t(3) = -1$이므로 $u = 3$에 대한 후회는 $T$ 이상입니다. 증명에서 깨지는 곳은 부분기울기의 부등식입니다. 한 점의 기울기가 멀리 있는 점의 값을 말해 주지 못합니다.
:::

## 확인 질문

:::check[(4)의 걸음은 (3)의 걸음보다 무엇이 좋습니까?]
$T$를 미리 알 필요가 없습니다. 걸음이 $t$만으로 정해지므로 언제 멈추어도 그때까지의 횟수 $T$에 대한 한계가 성립합니다. 대신 상수가 $1$에서 $\tfrac{3}{2}$으로 커집니다.
:::

:::check[$T = 1$이면 (5)는 무엇을 말합니까?]
$f_1(w_1) - f_1(u) \le \tfrac{G^2}{2\lambda}$라는 것입니다. 강볼록 함수에서는 한 점의 부분기울기의 크기만으로 그 점의 값이 최솟값보다 얼마나 클 수 있는지 알 수 있습니다.
:::
