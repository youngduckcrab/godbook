---
title: 차피–인판테 문제
title_en: The Chafee–Infante Problem
aliases: [차피–인판테 방정식, 차피-인판테 문제, Chafee–Infante equation, Chafee-Infante problem]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35B40", "35B35", "35B32", "34B18"]
level: grad
summary: "구간에서 경계값이 0 이고 반응항이 λ(u − u³) 인 방정식의 정상해를 모두 찾고 개수를 λ 로 센다. λ 가 제곱수를 지날 때마다 정상해가 한 쌍씩 갈라져 나오는 것, 부호가 바뀌지 않는 한 쌍만 안정하다는 것, 모든 해가 정상해 하나로 수렴한다는 것을 증명한다."
requires: [reaction-diffusion-equation, time-map-for-steady-states, bifurcation-of-steady-states-by-shooting, monotone-flow-to-steady-states, diffusive-logistic-equation, linearized-stability-of-steady-states, convergence-to-steady-states, reaction-diffusion-on-bounded-domains, reflection-method-for-reaction-diffusion, sturm-liouville-eigenfunction-expansion, sturm-comparison-theorem, derivative-limit-theorem, integration-by-parts]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Stability of the zero steady state (p.71), Theorem 13.2 (pp.73–74), Theorem 13.3 (pp.75–77)"
    checked: original
    note: "출처의 정리 13.2 는 구간의 디리클레 문제에서 부호가 바뀌는 정상해의 선형화 고윳값이 음수라는 것이고, 증명에서 정상해의 도함수 U′ 을 U′ 의 이웃한 두 영점 사이에서만 남겨 시험함수로 쓴다. 진술 (3)의 U_j(j ≥ 2)의 선형화 고윳값이 음수라는 것은 그 특별한 경우이고, 여기서는 같은 도함수를 스투름 비교 정리에 넣어 보인다. ±U₁ 의 안정성은 출처의 정리 13.3 과 달리 길이 함수의 단조성 대신 적분의 등식으로 보인다. 정상해 0 이 λ = 1 을 경계로 불안정해지는 것은 p.71 의 조건에 X = π, f′(0) = λ 를 넣은 것과 같다. 정상해의 목록 (1)과 (2), (4), (5)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\lambda > 0$이고 $f_\lambda(s) = \lambda(s - s^3)$이라 하자. 구간 $(0, \pi)$에서 경계값이 $0$인 [[reaction-diffusion-equation|반응확산 방정식]]
$$
\begin{gathered}
\partial_tu = \partial_x\partial_xu + \lambda(u - u^3), \\
u(0, t) = u(\pi, t) = 0
\end{gathered}
$$
의 [[reaction-diffusion-on-bounded-domains|디리클레 문제]]를 **차피–인판테 문제**(Chafee–Infante problem)라 한다. 정상해는 [[monotone-flow-to-steady-states|아랫해에서 출발한 해는 단조롭게 정상해로 간다]]의 문제 (D)의 것이고, 안정성은 [[linearized-stability-of-steady-states|정상해의 선형화 안정성]]의 것이다. $s - s^3$의 [[time-map-for-steady-states|길이 함수]]를 $\Lambda_1$이라 한다. 여기서 $\lambda$는 고윳값이 아니라 반응의 세기를 나타내는 매개변수이다.

다음이 성립한다.

1. (**정상해의 목록**) $\Lambda_1$은 $(0, 1)$에서 $(\pi, \infty)$로 가는 순증가 전단사이다. $j$가 자연수이고 $j^2 < \lambda$이면
   $$
   j\,\Lambda_1(m_j) = \pi\sqrt{\lambda}
   $$
   인 $m_j \in (0, 1)$이 정확히 하나 있고, $U_j'(0) > 0$이고 $(0, \pi)$에 영점이 정확히 $j - 1$개인 정상해 $U_j$가 정확히 하나 있다. 그 영점은 $\pi i/j$($1 \le i \le j - 1$)이고 $\max|U_j| = m_j$이다. 정상해는 $0$과 $j^2 < \lambda$인 $\pm U_j$뿐이다. 따라서 $N \ge 0$이 정수이고 $N^2 < \lambda \le (N + 1)^2$이면 정상해는 정확히 $2N + 1$개이다.
2. (**갈라져 나오는 모양**) $j$를 고정하고 $\lambda$가 $j^2$으로 내려가면
   $$
   m_j^2 = \frac{4(\lambda - j^2)}{3j^2}\bigl(1 + o(1)\bigr)
   $$
   이고, $[0, \pi]$에서 고르게 $U_j(x)/m_j \to \sin jx$이다.
3. (**안정성**)
   - (i) $\lambda \le 1$이면 유계이고 연속인 모든 처음 값에서 해가 고르게 $0$으로 간다. $\lambda < 1$이면 $0$은 $0 < \eta < 1 - \lambda$인 모든 비율 $\eta$로 지수적으로 안정하다.
   - (ii) $\lambda > 1$이면 $0$은 불안정하고, $U_1$과 $-U_1$은 지수적으로 안정하며, $j \ge 2$인 $\pm U_j$는 모두 불안정하다.
4. (**모든 해의 끝**) 유계이고 연속인 모든 처음 값에서 해는 모든 시각에 있고, (1)의 정상해 가운데 하나로 $[0, \pi]$에서 고르게 수렴한다.
5. (**부호가 일정한 처음 값**) $\lambda > 1$이고 $u_0 \ge 0$, $u_0 \ne 0$이면 해는 $U_1$로, $u_0 \le 0$, $u_0 \ne 0$이면 $-U_1$로 고르게 간다.
:::

:::english
Let $\lambda > 0$ and $f_\lambda(s) = \lambda(s - s^3)$. The Dirichlet problem $\partial_tu = \partial_x\partial_xu + \lambda(u - u^3)$, $u(0, t) = u(\pi, t) = 0$ on $(0, \pi)$ is called the **Chafee–Infante problem**. Steady states are those of problem (D) of the item on monotone flow, and stability is that of the item on linearized stability. Let $\Lambda_1$ be the time map of $s - s^3$. Here $\lambda$ is not an eigenvalue but a parameter measuring the strength of the reaction.

The following hold.

1. (**List of steady states**) $\Lambda_1$ is a strictly increasing bijection from $(0, 1)$ onto $(\pi, \infty)$. If $j$ is a natural number with $j^2 < \lambda$, there is exactly one $m_j \in (0, 1)$ with $j\,\Lambda_1(m_j) = \pi\sqrt{\lambda}$, and there is exactly one steady state $U_j$ with $U_j'(0) > 0$ and exactly $j - 1$ zeros in $(0, \pi)$. These zeros are $\pi i/j$ $(1 \le i \le j - 1)$, and $\max|U_j| = m_j$. The only steady states are $0$ and $\pm U_j$ with $j^2 < \lambda$. Hence, if $N \ge 0$ is an integer and $N^2 < \lambda \le (N + 1)^2$, there are exactly $2N + 1$ steady states.
2. (**Shape at the bifurcation**) For fixed $j$, as $\lambda$ decreases to $j^2$, $m_j^2 = \frac{4(\lambda - j^2)}{3j^2}\bigl(1 + o(1)\bigr)$ and $U_j(x)/m_j \to \sin jx$ uniformly on $[0, \pi]$.
3. (**Stability**)
   - (i) If $\lambda \le 1$, the solution tends to $0$ uniformly for every bounded continuous initial datum. If $\lambda < 1$, then $0$ is exponentially stable with every rate $0 < \eta < 1 - \lambda$.
   - (ii) If $\lambda > 1$, then $0$ is unstable, $U_1$ and $-U_1$ are exponentially stable, and $\pm U_j$ with $j \ge 2$ are all unstable.
4. (**The fate of every solution**) For every bounded continuous initial datum the solution exists for all times and converges uniformly on $[0, \pi]$ to one of the steady states in (1).
5. (**Initial data of one sign**) Let $\lambda > 1$. If $u_0 \ge 0$, $u_0 \ne 0$, the solution tends to $U_1$ uniformly; if $u_0 \le 0$, $u_0 \ne 0$, it tends to $-U_1$ uniformly.
:::

## 직관

반응항 $u - u^3$은 $u$를 $1$이나 $-1$로 밀어냅니다. 경계는 $u$를 $0$에 묶어 둡니다. 두 힘의 세기를 견주는 수가 $\lambda$입니다. $\lambda$가 작으면 경계가 이겨 모든 것이 $0$이 됩니다. $\lambda$가 커지면 가운데가 부풀어 오를 수 있고, 더 커지면 양수인 부분과 음수인 부분이 번갈아 놓인 모양도 균형을 이룹니다.

균형이 가능한 모양은 마디로 셉니다. 한 마디는 양 끝이 $0$이고 부호가 일정한 정상해 하나입니다. 이웃한 두 마디는 만나는 점에서 기울기가 같아야 하는데, 끝에서의 기울기가 높이를 정하므로 모든 마디의 높이가 같고 길이도 같습니다. 그래서 마디가 $j$개인 정상해는 구간을 $j$등분한 것이고, 한 마디에 필요한 가장 짧은 길이가 $\pi/\sqrt{\lambda}$이므로 $j < \sqrt{\lambda}$까지만 가능합니다.

안정성은 정상해의 도함수에서 읽습니다. 정상해를 옆으로 조금 밀어도 방정식은 여전히 성립하므로, $U_j'$은 선형화한 방정식을 고윳값 $0$으로 만족합니다. 마디가 둘 이상이면 $U_j'$이 안쪽에 영점을 둘 이상 가집니다. 고유함수는 영점이 많을수록 고윳값이 크므로, 영점이 없는 첫째 고유함수의 고윳값은 $0$보다 작아야 합니다. 마디가 둘 이상인 모양은 그래서 모두 불안정합니다.

처음 값이 무엇이든 해는 결국 목록 안의 하나로 갑니다. 그 가운데 작은 흔들림을 견디는 것은 $U_1$과 $-U_1$뿐입니다.

:::figure{name="chafee-infante-problem" alt="위 그림은 λ에 따른 정상해의 높이이다. 1, 4, 9, 16에서 위아래로 한 쌍씩 가지가 갈라져 나오고 첫째 쌍만 안정한 선이다. λ가 5인 세로선은 가지와 다섯 점에서 만난다. 아래 그림은 마디가 둘인 정상해와 그 부호를 바꾼 것이다."}
위 그림의 세로축은 정상해의 높이에 부호를 붙인 것으로, $U_j$는 $m_j$, $-U_j$는 $-m_j$에 놓았습니다. $\lambda$가 $j^2$을 넘을 때마다 $\pm U_j$가 갈라져 나오고, $\lambda = j^2$일 때는 아직 없습니다. 아래에는 고른 $j$의 $U_j$와 $-U_j$를 그렸습니다. 가지가 늘어도 안정한 것은 $\pm U_1$뿐입니다. 높이와 모양은 (1)의 식을 수치로 푼 것입니다.
:::

## 증명

:::idea
정상해의 영점 사이마다 길이 함수를 쓰고, 이웃한 마디의 기울기를 맞춘다. 안정성은 $U_1$을 첫째 고유함수와 곱하여 적분한 등식과, $U_j'$에 대한 스투름 비교로 정한다. 수렴은 정상해가 유한 개라는 것에서 나온다.
:::

:::hint
(1)에서 마디의 끝의 기울기의 제곱은 높이가 $h$일 때 $2\lambda F(h)$이다. $F(s) = \frac{s^2}{2} - \frac{s^4}{4}$는 $(0, 1)$에서 순증가한다.
:::

:::hint
(3)에서 $U = U_1$이고 $\varphi$가 선형화한 문제의 첫째 고유함수이면 $\mu_1\int U\varphi = 2\lambda\int U^3\varphi$이다.
:::

:::proof
아래에서 "길이"는 길이 함수로 정상해 세기, "선형화"는 정상해의 선형화 안정성, "로지스틱"은 [[diffusive-logistic-equation|확산이 있는 로지스틱 방정식]]을 가리킨다. $g(s) = s - s^3$, $F(s) = \int_0^s g$라 하자.

**1의 증명.** $F$는 $(0, 1)$에서 순증가하고 $m \ge 1$이면 $g(m) \le 0$이므로 $g$의 허용되는 높이의 집합은 $(0, 1)$이다. $g(s)/s = 1 - s^2$은 $(0, 1]$에서 순감소하고 $g'(0) = 1$이다. 길이의 (2), (3)의 (i), (4)의 (i), (5)에 의해 $\Lambda_1$은 연속이고 순증가하며 $m \to 0$일 때 $\pi$로, $m \to 1$일 때 $\infty$로 간다. 길이의 (6)의 (i)에 의해 $f_\lambda$의 길이 함수는 $\Lambda_1/\sqrt{\lambda}$이다.

$U \ne 0$이 정상해라 하자. $U'' = -f_\lambda(U)$이므로 $U$는 $[0, \pi]$에서 두 번 연속미분가능하고, $P = \lambda(1 - U^2)$으로 두면 $U'' + PU = 0$이다. [[sturm-comparison-theorem|스투름 비교 정리]]의 (1)에 의해 $U$의 영점은 유한 개이고 영점에서 $U' \ne 0$이다. 영점을 $0 = x_0 < x_1 < \dots < x_j = \pi$라 하자. $f_\lambda$가 홀함수이므로 $(x_{i-1}, x_i)$에서 $|U|$는 그 구간의 양의 정상해이고, 높이를 $h_i$라 하면 길이의 (1)의 (i)에 의해
$$
\begin{gathered}
x_i - x_{i-1} = \Lambda_1(h_i)/\sqrt{\lambda}, \\
|U'(x_{i-1})| = |U'(x_i)| = \sqrt{2\lambda F(h_i)}
\end{gathered}
$$
이다. 이웃한 마디가 $x_i$에서 같은 기울기를 가지므로 $F(h_i) = F(h_{i+1})$이고 $h_i = h_{i+1}$이다. 모든 마디의 높이가 같은 수 $h$이고 길이가 $\pi/j$이므로 $j\Lambda_1(h) = \pi\sqrt{\lambda}$이다. $\Lambda_1 > \pi$이므로 $j^2 < \lambda$이고 $h = m_j$이다. 길이의 (1)의 (ii)에 의해 마디마다 $|U|$가 정해진다. 영점에서 $U' \ne 0$이므로 부호는 번갈아 바뀌고, $U$는 $U'(0)$의 부호로 정해진다.

거꾸로 $j^2 < \lambda$이면 $j\Lambda_1(m_j) = \pi\sqrt{\lambda}$인 $m_j$가 하나 있다. 길이가 $\pi/j$인 구간 위의 높이 $m_j$의 양의 정상해를 부호를 번갈아 바꾸며 $j$번 이어 놓는다. 이은 점에서 값은 $0$이고, 마디가 가운데에 대하여 대칭이므로 양쪽의 기울기가 같다. 이계도함수는 양쪽에서 모두 $-f_\lambda(0) = 0$이다. [[derivative-limit-theorem|도함수의 한쪽 극한과 미분계수]]에 의해 이은 함수는 두 번 연속미분가능하고 정상해이다. 이것이 $U_j$이다. $j^2 < \lambda$인 자연수 $j$의 수는 $N^2 < \lambda \le (N + 1)^2$일 때 $N$이므로 정상해는 $2N + 1$개이다.

**2의 증명.** $\lambda \to j^2$이면 $\Lambda_1(m_j) = \pi\sqrt{\lambda}/j \to \pi$이므로 (1)에 의해 $m_j \to 0$이다. [[bifurcation-of-steady-states-by-shooting|쏘기로 보는 정상해의 분기]]의 (5)를 $m = 1$, $\ell = \pi$, $G(w, \lambda) = \lambda(w - w^3)$, $\lambda_0 = j^2$으로 쓴다. $B(\lambda) = \lambda$이고, 자연수 $i \ne j$에서 $\lambda_0 - i^2 \ne 0$이며 $B'(\lambda_0) = 1$이므로 가정이 성립한다. 거기의 $N$과 $q$는 $j$이고 $v_0 = W_0 = 1$이다. $Q = 0$이고 $\mathcal{C}(1, 1, 1) = -j^2$이므로 그 (ii)에서
$$
\lambda(s) = j^2 + \tfrac{3}{4}j^2s^2 + o(s^2)
$$
이다. $m_j \to 0$이므로 $\lambda$가 $j^2$에 가까우면 $U_j$는 $(0, j^2)$ 가까이의 $0$이 아닌 해이므로 어떤 $s \ne 0$의 $w_s = s(\sin jx + o(1))$과 같다. 그 항목에서 $w_s'(0) = sj$이므로 $s = U_j'(0)/j = \sqrt{2\lambda F(m_j)}/j$이고, $s > 0$이며 $s \to 0$이다. $o(1)$은 $x$에 대하여 고르다. 그래서 $m_j = s(1 + o(1))$이고 $\lambda - j^2 = \frac{3}{4}j^2s^2(1 + o(1))$이다. 두 식에서 진술이 나온다.

**3의 증명.** $f_\lambda(s)/s = \lambda(1 - s^2)$이므로 $f_\lambda$는 로지스틱의 가정을 $r = \lambda$로 만족한다. $(0, \pi)$의 첫째 디리클레 고윳값은 $1$이다.

(i) $\lambda \le 1$이라 하고 처음 값이 $|u_0|$인 해를 $v$라 하자. 로지스틱의 (1)에 의해 $v$는 고르게 $0$으로 간다. $f_\lambda$가 홀함수이므로 $-v$는 처음 값이 $-|u_0|$인 해이고, 디리클레 문제의 (4)에 의해 $-v \le u \le v$이다. $\lambda < 1$이면 $f_\lambda'(0) = \lambda < 1$이므로 선형화의 (2)의 (i)에서 나머지가 나온다.

(ii) $\lambda > 1$이면 선형화의 (2)의 (ii)에 의해 $0$은 불안정하다. $U$가 정상해이면 선형화한 문제는 $q = -\lambda(1 - 3U^2)$인 [[sturm-liouville-eigenfunction-expansion|스투름–리우빌 문제]]이다. 가장 작은 고윳값을 $\mu_1$, 양의 고유함수를 $\varphi$라 하자.

*$U = U_1$.* $\varphi'' = -\lambda(1 - 3U^2)\varphi - \mu_1\varphi$이고 $U'' = -\lambda(1 - U^2)U$이므로
$$
\varphi''U - \varphi U'' = 2\lambda U^3\varphi - \mu_1U\varphi
$$
이다. 양 끝에서 $U$와 $\varphi$가 $0$이므로 [[integration-by-parts|부분적분]]에 의해 왼쪽의 적분은 $0$이고
$$
\mu_1\int_0^\pi U\varphi = 2\lambda\int_0^\pi U^3\varphi
$$
이다. $(0, \pi)$에서 $U > 0$, $\varphi > 0$이므로 $\mu_1 > 0$이고, 선형화의 (3)에 의해 $U_1$은 지수적으로 안정하다. $-U_1$의 선형화한 문제는 $U_1$의 것과 같다.

*$U = \pm U_j$, $j \ge 2$.* $V = U'$은 두 번 미분가능하고 $V'' + \lambda(1 - 3U^2)V = 0$을 만족하며 $0$이 아니다. 마디마다 $|U|$가 최댓값을 갖는 점에서 $V = 0$이므로 $V$는 $(0, \pi)$에 영점을 둘 이상 갖는다. 스투름 비교 정리의 (1)의 (iii)에 의해 이웃한 영점 $\alpha < \beta$가 $(0, \pi)$에 있다. $\mu_1 \ge 0$이라 하자. $\varphi$는 $y'' + (\lambda(1 - 3U^2) + \mu_1)y = 0$의 해이므로 그 정리의 (2)에 의해 $\varphi$는 $(\alpha, \beta)$에 영점을 갖거나 $[\alpha, \beta]$에서 $V$의 상수배이다. 뒤의 경우에도 $\varphi(\alpha) = 0$이다. 둘 다 $(0, \pi)$에서 $\varphi > 0$이라는 데 어긋난다. 그러므로 $\mu_1 < 0$이고 선형화의 (4)에 의해 $U$는 불안정하다.

**4의 증명.** $K = \max\{1, \sup|u_0|\}$이면 $f_\lambda(K) \le 0 \le f_\lambda(-K)$이므로 상수 $K$와 $-K$는 경계조건에 맞는 정상 윗해와 아랫해이고, 디리클레 문제의 (5)와 (3)에 의해 해는 $|u| \le K$를 만족하며 모든 시각에서 있다. 시각 $1$의 값 $u(\cdot, 1)$은 $[0, \pi]$에서 연속이고 양 끝에서 $0$이므로, [[reflection-method-for-reaction-diffusion|반사법]]의 (2)에 의해 거기서 다시 출발한 해는 구간을 상자로 본 상자의 문제의 해이다. (1)에 의해 정상해는 유한 개이므로 [[convergence-to-steady-states|유계인 해는 정상해로 다가간다]]의 (2)에 의해 해는 그 가운데 하나로 고르게 수렴한다.

**5의 증명.** 첫째 주장은 $r = \lambda > 1$로 쓴 로지스틱의 (2)이다. 거기의 양의 정상해는 (1)에 의해 $U_1$이다. 둘째 주장은 $-u$에 첫째를 쓴 것이다.
:::

## 예시와 반례

:::example[λ = 5 일 때의 다섯 정상해]
$2^2 < 5 \le 3^2$이므로 정상해는 $0$, $\pm U_1$, $\pm U_2$의 다섯입니다. $\Lambda_1(m_1) = \pi\sqrt{5} \approx 7.025$와 $2\Lambda_1(m_2) = \pi\sqrt{5}$를 풀면 높이는 $m_1 \approx 0.9717$, $m_2 \approx 0.5138$입니다. 선형화한 문제의 가장 작은 고윳값을 격자로 계산하면
$$
\begin{array}{c|ccc}
 & 0 & \pm U_1 & \pm U_2 \\ \hline
\mu_1 & -4 & 7.08 & -2.14
\end{array}
$$
입니다. $0$에서는 정확히 $1 - 5 = -4$입니다. 안정한 것은 $\pm U_1$뿐입니다. 작은 흔들림이 늘 있는 실험에서 오래 볼 수 있는 상태는 이 둘이라는 뜻입니다.
:::

:::example[갈라진 직후의 높이]
$j = 1$입니다. (2)의 식 $\sqrt{4(\lambda - 1)/3}$과 $\Lambda_1(m_1) = \pi\sqrt{\lambda}$를 푼 참값을 견줍니다.
$$
\begin{array}{c|cc}
\lambda & \text{(2)의 식} & m_1 \\ \hline
1.01 & 0.11547 & 0.11487 \\
1.1 & 0.3651 & 0.3474 \\
5 & 2.31 & 0.9717
\end{array}
$$
문턱을 $1\%$ 넘었을 때 높이는 이미 $0.11$을 넘습니다. 제곱근으로 자라기 때문에 처음에 아주 빠릅니다. $\lambda = 5$의 줄은 이 식을 문턱에서 먼 곳에 쓰면 안 된다는 것을 보여 줍니다. 참값은 $1$을 넘지 못합니다.
:::

:::counterexample[불안정한 정상해로 가는 해도 있다]
$\lambda = 5$이고 $u_0(x) = \varepsilon\sin 2x$($\varepsilon > 0$)라 합시다. $-u(\pi - x, t)$도 같은 처음 값을 가진 해이므로 해의 유일성에 의해 $u(\pi - x, t) = -u(x, t)$이고, 모든 시각에 $u(\pi/2, t) = 0$입니다. 그래서 $u$를 $(0, \pi/2)$로 제한한 것은 그 구간의 디리클레 문제의 해입니다. 이 구간의 첫째 고윳값은 $4 < 5$이고 처음 값은 양수이므로, 확산이 있는 로지스틱 방정식의 (2)에 의해 그 구간의 양의 정상해, 곧 $U_2$의 왼쪽 마디로 갑니다. 전체에서 $u \to U_2$입니다.

$U_2$는 불안정한데도 그리로 가는 해가 있습니다. 불안정하다는 것은 가까이에서 출발한 모든 해가 떠난다는 뜻이 아니라, 떠나는 해가 얼마든지 가까이에 있다는 뜻입니다. 컴퓨터로 이 해를 계산하면 이것이 보입니다. 구간을 $200$칸으로 나누고 $\varepsilon = 0.1$로 시각 $20$까지 계산했더니 $U_2$가 아니라 $-U_1$이 나왔습니다. 반올림 오차가 대칭을 깨고, 깨진 만큼이 $e^{2.14t}$배로 자랐기 때문입니다.
:::

:::counterexample[λ 가 정확히 제곱수일 때]
$\lambda = 4$이면 $j^2 < 4$인 $j$는 $1$뿐이므로 정상해는 셋입니다. $\sin 2x$가 $0$에서 선형화한 방정식 $w'' + 4w = 0$의 해라는 것만 보고 정상해를 다섯으로 세면 틀립니다. 선형방정식에서는 $\sin 2x$의 모든 배수가 해이지만, 세제곱 항이 있으면 마디가 둘인 모양 가운데 해가 되는 것은 없습니다.
:::

## 확인 질문

:::check[λ = 20 이면 정상해는 모두 몇 개이고, 그 가운데 안정한 것은 몇 개입니까?]
$4^2 < 20 \le 5^2$이므로 $N = 4$이고 정상해는 $9$개입니다. 안정한 것은 (3)의 (ii)에 의해 $U_1$과 $-U_1$의 $2$개입니다. $\lambda$가 아무리 커져도 안정한 것은 둘입니다.
:::

:::check[길이 L 인 구간에서 경계값이 0 인 ∂ₜv = ∂ₓ∂ₓv + v − v³ 의 정상해는 L = 10 일 때 몇 개입니까?]
$v(x, t) = u(\pi x/L,\ \pi^2t/L^2)$으로 두면 $u$는 $\lambda = (L/\pi)^2$인 차피–인판테 문제의 해입니다. $L = 10$이면 $\lambda \approx 10.13$이고 $3^2 < 10.13 \le 4^2$이므로 $7$개입니다. 일반으로 $L$이 $\pi$의 정수배를 넘을 때마다 둘씩 늘어납니다.
:::
