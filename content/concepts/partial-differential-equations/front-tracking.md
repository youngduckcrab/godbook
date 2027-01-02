---
title: 파면 추적
title_en: Front Tracking
aliases: [파면 추적법, 꺾은선 유량함수, 파면, front tracking, wave front tracking, polygonal approximation]
kind: theorem
field: partial-differential-equations
msc: ["35L65", "35L67", "65M25"]
level: grad
summary: 유량함수가 꺾은선이고 초깃값이 꼭짓점의 값만 갖는 계단이면, 엔트로피 해도 모든 시각에 계단이다. 도약의 자리는 유한 개의 선분과 반직선으로 움직이고 서로 부딪치는 일은 유한 번뿐이다. 그 횟수를 초깃값의 전변동으로 누른다.
requires: [integrable-functions-continuous-in-time, entropy-solution, rankine-hugoniot-condition, entropy-condition-for-shocks, l1-contraction-for-entropy-solutions, total-variation-on-the-line, finite-set, finite-sum-of-reals]
proof: full
sources:
  - ref: venkatesh-front-tracking
    loc: "2.2 절, Theorem 2.4 (p.9–11), Lemma 3.1 과 Definition 3 (p.11–12)"
    checked: original
    note: "출처는 유량함수가 자리에도 기대는 방정식을 다루고, 볼록한 유량함수에서 충돌마다 파면 하나가 남아 충돌이 유한 번이라는 것과 조각마다 일차인 유량함수의 계단 모양 해를 말한다. Theorem 2.4 에는 전변동이 시각에 따라 늘지 않는다는 것도 들어 있고 (4)에 해당한다. 이 항목은 유량함수가 미지함수만의 꺾은선이고 볼록하지 않아도 되는 경우이다. 전변동과 파면의 개수를 함께 쓰는 (3)의 셈은 이 사이트에서 썼다."
  - ref: bressan-conservation-laws-past-and-future
    loc: "3 Approximation methods 절의 셋째 항목 Front tracking approximations (p.13–14)"
    checked: original
    note: "출처는 연립방정식의 파면 추적을 설명하고, 파면의 개수가 한없이 늘지 않게 하는 장치를 둔다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$E_\infty$, $G_\infty$와 단면은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이고, 국소 립시츠와 엔트로피 해는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 것이며, 전변동 $\operatorname{TV}$는 [[total-variation-on-the-line|함수의 전변동]]의 것이다. $P$는 공집합이 아닌 실수의 [[finite-set|유한집합]]이다. $F : \mathbb{R} \to \mathbb{R}$는 국소 립시츠이고, $P$의 이웃한 두 원소를 끝점으로 하는 닫힌구간마다 일차 이하의 다항식이다. 곧 $[\min P, \max P]$에서 $F$의 그래프는 $P$의 점에서만 꺾일 수 있는 꺾은선이다.

**$P$-계단함수.** $g : \mathbb{R} \to \mathbb{R}$가 상수이고 그 값이 $P$에 들거나, $p_1 < \cdots < p_n$인 실수와 $c_0, \dots, c_n \in P$가 있어 $x < p_1$에서 $c_0$, $p_i \le x < p_{i+1}$에서 $c_i$($1 \le i < n$), $x \ge p_n$에서 $c_n$이면 $g$를 **$P$-계단함수**라 한다. $P$-계단함수는 모든 점에서 오른쪽에서 연속이다.

**도약의 분해.** $a$, $b$가 $P$의 서로 다른 원소라 하자. $c_0 = a$로 두고, $c_{i-1} \ne b$까지 정해졌으면 $c_{i-1}$과 $b$ 사이에 있거나 $b$인 $p \in P$, $p \ne c_{i-1}$ 전체에서 본 기울기
$$
\frac{F(p) - F(c_{i-1})}{p - c_{i-1}}
$$
의 최솟값을 $s_i$라 하고, 최솟값을 주는 $p$ 가운데 $b$에 가장 가까운 것을 $c_i$라 한다. $c_k = b$가 되면 멈춘다. $c_0, c_1, \dots, c_k$는 $a$에서 $b$로 가는 단조로운 열이므로 반드시 멈춘다.

다음이 성립한다.

1. (**꺾은선 유량의 리만 문제**) $a$, $b$와 $c_i$, $s_i$가 위와 같다고 하자.
   - (i) $s_1 < s_2 < \cdots < s_k$이다.
   - (ii) $c_{i-1}$과 $c_i$ 사이의 모든 $r$에서, $L_i$를 두 점 $(c_{i-1}, F(c_{i-1}))$, $(c_i, F(c_i))$를 지나는 일차식이라 하면 $a < b$일 때 $F(r) \ge L_i(r)$이고 $a > b$일 때 $F(r) \le L_i(r)$이다.
   - (iii) $x < s_1t$이면 $a$, $s_it \le x < s_{i+1}t$이면 $c_i$($1 \le i < k$), $x \ge s_kt$이면 $b$인 함수는 $E_\infty$ 위의 $F$의 엔트로피 해이고, 그 초깃값은 $x < 0$에서 $a$, $x \ge 0$에서 $b$이다.
2. (**파면 추적 해**) $f$가 $P$-계단함수이면, 초깃값이 $f$인 $E_\infty$ 위의 $F$의 엔트로피 해 $u$ 가운데 다음을 만족하는 것이 정확히 하나 있다. 모든 $t \ge 0$에서 $u(\cdot, t)$는 $P$-계단함수이고, 유한 개의 선분과 반직선
   $$
   \{(y + \sigma(t - \tau), t) : t \in I\}
   $$
   이 있어 그 합집합 밖에서 $u$는 국소적으로 상수이다. 여기서 $I$는 $[\tau, \tau']$ 또는 $[\tau, \infty)$ 꼴이다. 이 $u$를 초깃값이 $f$인 **파면 추적 해**라 한다.
3. (충돌은 유한 번) (2)의 $u$에서 도약이 지나는 선을 **파면**(front)이라 하고, $t > 0$에서 둘 이상의 파면이 모여드는 점을 **충돌점**이라 한다. $P$의 원소가 둘 이상이고 $\delta$가 $P$의 서로 다른 두 원소의 차의 최솟값일 때 $K = \operatorname{TV}(f)/\delta$로 두면, 충돌점은 $K + \frac{1}{2}K^2$개 이하이다. $P$의 원소가 하나이면 충돌점이 없다.
4. (전변동) (2)의 $u$에서 $t$에서의 값이 $\operatorname{TV}(u(\cdot, t))$인 함수는 단조감소이다. 특히 $\operatorname{TV}(u(\cdot, t)) \le \operatorname{TV}(f)$이다.
:::

:::english
$E_\infty$, $G_\infty$ and sections are those of the item on bounded functions continuous in time, locally Lipschitz functions and entropy solutions are those of the item on entropy pairs and entropy solutions, and the total variation $\operatorname{TV}$ is that of the item on the total variation of a function. $P$ is a nonempty finite set of real numbers. $F : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz and is a polynomial of degree at most one on every closed interval whose endpoints are neighbouring elements of $P$. That is, on $[\min P, \max P]$ the graph of $F$ is a polygonal line that can bend only at points of $P$.

**$P$-step functions.** $g : \mathbb{R} \to \mathbb{R}$ is called a **$P$-step function** if it is constant with value in $P$, or if there are real numbers $p_1 < \cdots < p_n$ and $c_0, \dots, c_n \in P$ such that $g$ is $c_0$ for $x < p_1$, $c_i$ for $p_i \le x < p_{i+1}$ ($1 \le i < n$) and $c_n$ for $x \ge p_n$. A $P$-step function is continuous from the right at every point.

**Decomposition of a jump.** Let $a$, $b$ be distinct elements of $P$. Put $c_0 = a$. If $c_{i-1} \ne b$ has been determined, let $s_i$ be the minimum of the slopes
$$
\frac{F(p) - F(c_{i-1})}{p - c_{i-1}}
$$
over all $p \in P$, $p \ne c_{i-1}$, that lie between $c_{i-1}$ and $b$ or equal $b$, and let $c_i$ be the one closest to $b$ among the $p$ that give the minimum. Stop when $c_k = b$. Since $c_0, c_1, \dots, c_k$ is a monotone sequence from $a$ to $b$, the process does stop.

The following hold.

1. (**The Riemann problem for a polygonal flux**) Let $a$, $b$ and $c_i$, $s_i$ be as above.
   - (i) $s_1 < s_2 < \cdots < s_k$.
   - (ii) For every $r$ between $c_{i-1}$ and $c_i$, with $L_i$ the affine function through the two points $(c_{i-1}, F(c_{i-1}))$, $(c_i, F(c_i))$, we have $F(r) \ge L_i(r)$ if $a < b$ and $F(r) \le L_i(r)$ if $a > b$.
   - (iii) The function equal to $a$ for $x < s_1t$, to $c_i$ for $s_it \le x < s_{i+1}t$ ($1 \le i < k$) and to $b$ for $x \ge s_kt$ is an entropy solution of $F$ on $E_\infty$, and its initial value is $a$ for $x < 0$ and $b$ for $x \ge 0$.
2. (**Front tracking solution**) If $f$ is a $P$-step function, then among the entropy solutions $u$ of $F$ on $E_\infty$ with initial value $f$ there is exactly one with the following property. For every $t \ge 0$ the function $u(\cdot, t)$ is a $P$-step function, and there are finitely many segments and half-lines
   $$
   \{(y + \sigma(t - \tau), t) : t \in I\}
   $$
   off whose union $u$ is locally constant. Here $I$ has the form $[\tau, \tau']$ or $[\tau, \infty)$. This $u$ is called the **front tracking solution** with initial value $f$.
3. (Finitely many collisions) For the $u$ of (2), the lines followed by the jumps are called **fronts**, and a point with $t > 0$ at which two or more fronts come together is called a **collision point**. If $P$ has at least two elements, $\delta$ is the minimum of the differences of two distinct elements of $P$ and $K = \operatorname{TV}(f)/\delta$, then there are at most $K + \frac{1}{2}K^2$ collision points. If $P$ has one element, there is none.
4. (Total variation) For the $u$ of (2), the function whose value at $t$ is $\operatorname{TV}(u(\cdot, t))$ is decreasing. In particular $\operatorname{TV}(u(\cdot, t)) \le \operatorname{TV}(f)$.
:::

## 직관

매끄러운 유량함수에서 부채꼴이 생기는 까닭은 값마다 빠르기 $F'(k)$가 다르기 때문입니다. 유량함수가 꺾은선이면 빠르기도 몇 개뿐이어서 부채꼴이 계단 몇 개로 바뀝니다. 그러면 해에 나타나는 것은 상수 조각과 똑바로 움직이는 도약뿐이고, 모든 계산이 직선 두 개의 교점을 구하는 일이 됩니다.

도약을 나누는 규칙은 그래프로 읽으면 쉽습니다. $a < b$이면 두 점 사이에서 그래프를 아래에서 실로 팽팽하게 당긴 꺾은선을 그립니다. 그 꺾은선의 조각 하나가 도약 하나이고 기울기가 빠르기입니다. $a > b$이면 위에서 당깁니다.

걱정은 충돌이 한없이 잦아지지 않느냐는 것입니다. 같은 방향의 도약끼리 부딪치면 하나로 합쳐져 파면이 줍니다. 올라가는 도약과 내려가는 도약이 부딪치면 서로 깎여 전변동이 줍니다. 이때는 파면이 늘 수도 있지만, 전변동은 정해진 크기 이상으로만 줄기 때문에 이런 일은 몇 번밖에 일어나지 못합니다.

## 증명

:::idea
먼저 도약의 자리만 쫓아가는 계산을 정하고, 그 계산이 유한 번의 충돌 뒤에 끝난다는 것을 수의 셈으로 보인다. 그런 다음 얻은 함수 전체에 랭킨–위고니오 조건과 올레이닉 조건을 한 번에 쓴다.
:::

:::hint
한 점에 모여드는 파면의 빠르기는 왼쪽부터 순감소한다. 모두 올라가는 도약이라면 그 현들을 이은 꺾은선은 어느 쪽으로 굽는가?
:::

:::hint
파면의 개수 $N$만으로는 줄어드는 양이 되지 않는다. $N$에 전변동의 상수배를 더해 보라.
:::

:::proof
"RH"는 [[rankine-hugoniot-condition|랭킨–위고니오 조건]], "충격파"는 [[entropy-condition-for-shocks|충격파의 엔트로피 조건]]의 번호이다.

**(1).** (i) $i < k$라 하자. $c_{i+1}$은 $c_i$보다 $b$에 가깝거나 $b$이므로, $s_i$와 $c_i$의 정의에 의해 $c_{i-1}$에서 $c_{i+1}$까지의 기울기는 $s_i$보다 크다. 이 기울기는 $s_i$와 $s_{i+1}$을 길이 $|c_i - c_{i-1}|$과 $|c_{i+1} - c_i|$로 가중평균한 값이므로 $s_{i+1} > s_i$이다.

(ii) $c_{i-1}$과 $c_i$ 사이의 $p \in P$에서 $c_{i-1}$부터의 기울기는 $s_i$ 이상이다. $a < b$이면 $p - c_{i-1} > 0$을 곱해 $F(p) \ge L_i(p)$이고, $a > b$이면 $p - c_{i-1} < 0$을 곱해 $F(p) \le L_i(p)$이다. $p = c_{i-1}$, $c_i$에서는 등식이다. $F - L_i$는 $P$의 이웃한 두 점 사이에서 일차 이하의 다항식이므로, 두 끝에서의 부호가 사이에서도 유지된다.

(iii) $Z$를 반직선 $x = s_it$($t \ge 0$) $k$개의 합집합이라 하자. 이들은 원점에서만 만나고, 함수는 $Z$ 밖에서 국소적으로 상수이다. RH (1)의 (ii)에 의해 조각마다 매끄럽고, 곡선점의 두 쪽의 값은 $c_{i-1}$, $c_i$이며 빠르기 $s_i$는 현의 기울기이다. RH (2)에 의해 약한 해이고, (ii)는 바로 올레이닉 조건이므로 충격파 (1)에 의해 엔트로피 해이다. $t = 0$에서는 가운데 구간들이 비므로 초깃값은 말한 대로이다.

**파면을 쫓아가는 계산.** $g$가 상수가 아닌 $P$-계단함수이고 $t_0 \ge 0$이라 하자. $g$가 실제로 뛰는 점마다 그 도약을 위와 같이 분해하고, 조각마다 그 점에서 출발해 빠르기 $s_i$로 움직이는 파면을 하나 둔다. 모든 파면을 왼쪽부터, 같은 점에서 출발한 것은 빠르기가 작은 것부터 늘어놓아
$$
\begin{aligned}
x_j(t) &= y_j + \sigma_j(t - t_0) \\
&\qquad (1 \le j \le N)
\end{aligned}
$$
라 하고, 파면 사이의 값을 차례로 $d_0, d_1, \dots, d_N$이라 한다. $d_{j-1} \ne d_j$이고, $y_j \le y_{j+1}$이며 $y_j = y_{j+1}$이면 $\sigma_j < \sigma_{j+1}$이다. $y_j < y_{j+1}$이고 $\sigma_j > \sigma_{j+1}$인 모든 $j$에서 본
$$
\frac{y_{j+1} - y_j}{\sigma_j - \sigma_{j+1}}
$$
의 최솟값을 $\tau$라 하고, 그런 $j$가 없으면 $\tau = \infty$라 한다. $t_0 < t < t_0 + \tau$이면 $x_1(t) < \cdots < x_N(t)$이고, $\tau < \infty$이면 $t = t_0 + \tau$에서 $x_1 \le \cdots \le x_N$이며 적어도 한 쌍은 같다. $t_0 \le t \le t_0 + \tau$($\tau = \infty$이면 $t_0 \le t$)에서 $x < x_1(t)$이면 $d_0$, $x_j(t) \le x < x_{j+1}(t)$이면 $d_j$, $x \ge x_N(t)$이면 $d_N$으로 값을 정한다. 각 시각의 단면은 $P$-계단함수이고 $t = t_0$에서는 $g$이다. $\tau < \infty$이면 시각 $t_0 + \tau$의 단면을 새 $g$로, $t_0 + \tau$를 새 $t_0$으로 하여 되풀이한다. $g$가 상수이면 그 뒤로 늘 그 상수로 둔다.

$t_0 = 0$, $g = f$에서 시작한다. 걸음마다 정해지는 것이 하나뿐이므로 이 계산에는 고를 것이 없다. 이제 걸음이 유한 번이라는 것을 보인다.

**한 점에서 일어나는 일.** 시각 $t_0 + \tau$에 자리 $y$에 $j$번째부터 $l$번째까지의 파면이 모인다고 하자($j \le l$).

*파면 하나만 올 때*($j = l$). $d_{j-1}$, $d_j$는 어떤 분해에서 이웃한 $c_{i-1}$, $c_i$이다. $c_{i-1}$에서 $c_i$로 가는 도약을 새로 분해하면, 후보가 되는 $p$가 앞의 후보의 일부이고 최솟값 $s_i$를 주는 $c_i$를 포함하므로 첫 걸음에서 $c_i$에 닿는다. 따라서 파면 하나가 같은 빠르기로 나간다. 곧 그 파면은 똑바로 이어진다.

*충돌점일 때*($j < l$). 시각 $t_0 + \tau$ 바로 앞에서 $x_j < \cdots < x_l$이었다가 만나므로 $\sigma_j > \sigma_{j+1} > \cdots > \sigma_l$이다. 새 도약은 $d_{j-1}$에서 $d_l$로 가는 것이고, 두 값이 같으면 나가는 파면은 없다.

*같은 방향의 충돌.* $d_j - d_{j-1}, \dots, d_l - d_{l-1}$의 부호가 모두 같은 경우이다. 모두 양수라 하자. $s$를 $d_{j-1}$에서 $d_l$까지의 기울기라 하고 $p \in P$가 $d_{j-1} < p < d_l$이라 하자. 점 $(d_i, F(d_i))$($j - 1 \le i \le l$)를 차례로 이은 꺾은선을 $\Pi$라 하면 (1)의 (ii)에 의해 $F(p) \ge \Pi(p)$이다. $\Pi$의 조각의 기울기는 $\sigma_j, \dots, \sigma_l$로 감소하므로, $d_{j-1}$에서 $p$까지의 평균 기울기는 $p$에서 $d_l$까지의 평균 기울기 이상이고, 따라서 둘의 가중평균인 $s$ 이상이다. 그러므로
$$
\begin{aligned}
&\frac{F(p) - F(d_{j-1})}{p - d_{j-1}} \\
&\quad \ge \frac{\Pi(p) - \Pi(d_{j-1})}{p - d_{j-1}} \ge s
\end{aligned}
$$
이다. 곧 기울기의 최솟값은 $s$이고 $d_l$이 그것을 주므로, 새 도약은 파면 하나로 분해된다. 모두 음수이면 (1)의 (ii)에서 $F(p) \le \Pi(p)$이고 $p - d_{j-1} < 0$이므로 같은 두 부등식을 얻고, 결론이 같다. 이 충돌점에서 파면의 개수는 $1$ 이상 준다. $|d_l - d_{j-1}| = \sum_{i=j}^{l}|d_i - d_{i-1}|$이다.

*섞인 충돌.* 부호가 섞인 경우이다. 올라간 높이의 합을 $A$, 내려간 높이의 합을 $B$라 하면 둘 다 $\delta$ 이상이고
$$
\begin{aligned}
&\sum_{i=j}^{l}|d_i - d_{i-1}| - |d_l - d_{j-1}| \\
&\quad = A + B - |A - B| \\
&\quad = 2\min(A, B) \ge 2\delta
\end{aligned}
$$
이다. 들어온 파면은 둘 이상이다. 나가는 파면은 저마다 높이가 $\delta$ 이상이고 높이의 합이 $|d_l - d_{j-1}|$이므로 $|d_l - d_{j-1}|/\delta$개 이하이다.

**충돌점을 세기.** $P$의 원소가 하나이면 $f$는 상수이고 파면이 없다. 둘 이상이라 하자. 한 걸음, 곧 시각 $t_0$과 $t_0 + \tau$ 사이에서 파면의 개수를 $N$, 그 도약의 높이의 합을 $W$라 하자. 파면이 없으면 둘 다 $0$이다. [[total-variation-on-the-line|함수의 전변동]]의 (1)의 (v)에 의해 $W$는 그 사이의 단면의 전변동이다. 분해한 조각들은 한 방향으로 가므로 높이의 합은 나누기 전의 도약의 높이와 같고, 따라서 $W$는 시각 $t_0$의 단면의 전변동이기도 하다. 처음 걸음에서는 $W = \operatorname{TV}(f) = K\delta$이고, 파면마다 높이가 $\delta$ 이상이므로 $N \le K$이다.

시각 $t_0 + \tau$의 충돌점 가운데 같은 방향의 것이 $m_1$개, 섞인 것이 $m_2$개라 하고 다음 걸음의 두 수를 $N'$, $W'$이라 하자. 높이의 합은 자리마다 더해지므로
$$
W' \le W - 2\delta m_2
$$
이고, 특히 $W$는 늘지 않아 늘 $K\delta$ 이하이다. 섞인 충돌점에서 나가는 파면은 모두 합쳐 $W'/\delta \le K$개 이하이므로
$$
\begin{aligned}
N' &\le N - m_1 - 2m_2 + \kappa, \\
\kappa &= \begin{cases} K & (m_2 \ge 1) \\ 0 & (m_2 = 0) \end{cases}
\end{aligned}
$$
이다. 어느 경우에나 $\kappa \le Km_2$이다. 이제 $\Phi = N + \frac{K}{2\delta}W$로 두면 다음 걸음의 값 $\Phi'$은
$$
\begin{aligned}
\Phi' - \Phi &\le -m_1 - 2m_2 + Km_2 \\
&\quad - \frac{K}{2\delta}\cdot 2\delta m_2 \\
&\le -(m_1 + m_2)
\end{aligned}
$$
를 만족한다. 곧 $\Phi$는 걸음마다 그 시각의 충돌점의 개수 이상으로 줄고, 음수가 되지 않으며, 처음 값은 $K + \frac{K}{2\delta}K\delta = K + \frac{1}{2}K^2$ 이하이다. 걸음이 끝나는 시각마다 충돌점이 하나 이상 있으므로 걸음은 유한 번이고, 마지막 걸음에서 $\tau = \infty$이거나 $g$가 상수이다. 따라서 계산은 모든 $t \ge 0$에서 함수 $u$를 정하고, 충돌점은 모두 $K + \frac{1}{2}K^2$개 이하이다.

**엔트로피 해라는 것.** 걸음마다 나온 파면의 조각들은 유한 개의 선분과 반직선이다. $Z$를 그 합집합이라 하자. 서로 다른 두 조각은 많아야 한 점에서 만난다. 같은 걸음의 두 파면은 출발점이 다르거나 빠르기가 다른 두 직선의 조각이고, 다른 걸음의 두 조각은 함께 드는 시각이 많아야 하나이기 때문이다. $u$는 $Z$ 밖에서 국소적으로 상수이다. 걸음의 경계 $t_0 + \tau$에서 $Z$에 들지 않는 점 가까이에서는 앞뒤 걸음의 값이 모두 그 시각의 단면의 같은 상수이다. 값은 유한집합 $P$에 들므로 $u$와 $F(u)$는 유계이다. RH (1)의 (ii)에 의해 $u$는 $Z$ 밖에서 조각마다 매끄럽다.

조각의 끝점이 아닌 점에서는 두 쪽의 값이 $d_{j-1}$, $d_j$이고 빠르기가 $\sigma_j$이다. 이것은 어떤 분해의 $c_{i-1}$, $c_i$, $s_i$이므로 (1)에 의해 랭킨–위고니오 조건과 올레이닉 조건이 성립한다. 조각의 끝점이 곡선점이면, 그 점의 두 쪽의 값과 빠르기는 같은 곡선에서 가까운 점들의 것의 극한이고 가까운 점들에서는 그것들이 일정하므로 같은 조건이 성립한다. RH (2)에 의해 $u$는 약한 해이고, 충격파 (1)에 의해 엔트로피 해이다.

**(2)의 유일성.** 두 함수가 (2)를 만족하면 [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (2)에 의해 시각마다 단면이 거의 같다. 두 단면은 $P$-계단함수이므로, 어느 점에서 다르면 그 오른쪽의 어떤 구간 전체에서 서로 다른 두 상수가 되어 차의 적분이 양수이다. 그러므로 모든 점에서 같다. (3)은 위에서 보였다.

**(4).** 한 걸음 안에서 $\operatorname{TV}(u(\cdot, t))$는 $W$로 일정하고, 걸음이 끝나는 시각의 단면의 전변동은 다음 걸음의 $W' \le W$이다.
:::

## 예시와 반례

:::example[버거스 방정식의 덩어리를 꺾은선으로 따라가기]
$P = \{0, \frac{1}{2}, 1\}$이고 $F$가 $P$의 점에서 $\frac{1}{2}s^2$과 같은 꺾은선이라 합시다. $F(0) = 0$, $F(\frac{1}{2}) = \frac{1}{8}$, $F(1) = \frac{1}{2}$이므로 기울기는 $[0, \frac{1}{2}]$에서 $\frac{1}{4}$, $[\frac{1}{2}, 1]$에서 $\frac{3}{4}$입니다. 초깃값은 $0 \le x < 1$에서 $1$, 나머지에서 $0$입니다.

- $x = 0$에서 $0$이 $1$로 올라갑니다. $0$에서 잰 기울기는 $\frac{1}{2}$까지 $\frac{1}{4}$, $1$까지 $\frac{1}{2}$이므로 $c_1 = \frac{1}{2}$, $s_1 = \frac{1}{4}$이고, 이어서 $c_2 = 1$, $s_2 = \frac{3}{4}$입니다.
- $x = 1$에서 $1$이 $0$으로 내려갑니다. $1$에서 잰 기울기는 $\frac{1}{2}$까지 $\frac{3}{4}$, $0$까지 $\frac{1}{2}$이므로 파면 하나이고 빠르기는 $\frac{1}{2}$입니다.
- $\frac{3}{4}t = 1 + \frac{1}{2}t$에서 $t = 4$, $x = 3$입니다. 올라가는 도약과 내려가는 도약이 부딪쳐 $\frac{1}{2}$에서 $0$으로 가는 도약이 남고 빠르기는 $\frac{1}{4}$입니다.
- 그 뒤에는 $x = \frac{1}{4}t$와 $x = 2 + \frac{1}{4}t$가 나란히 가므로 충돌이 없습니다.

$t \ge 4$의 해는 너비 $2$, 높이 $\frac{1}{2}$인 덩어리이고 넓이는 $1$입니다. 전변동은 $2$에서 $1$로 줄었습니다. (3)의 상한은 $K = 4$일 때 $12$이고 실제의 충돌점은 하나입니다.
:::

:::example[세 파면이 한 점에서 부딪치기]
$P = \{0, 1, 2, 3\}$이고 $F$가 $P$의 점에서 $\frac{1}{2}s^2$과 같은 꺾은선이라 합시다. 초깃값이 $x = -\frac{5}{2}$에서 $3$에서 $2$로, $x = -\frac{3}{2}$에서 $2$에서 $1$로, $x = -\frac{1}{2}$에서 $1$에서 $0$으로 뛰면 빠르기는 $\frac{5}{2}$, $\frac{3}{2}$, $\frac{1}{2}$이고 셋이 $t = 1$에 $x = 0$에서 함께 만납니다. 나가는 것은 $3$에서 $0$으로 가는 파면 하나이고 빠르기는 $\frac{9/2}{3} = \frac{3}{2}$입니다. 이것은 충돌점 하나로 셉니다.
:::

:::counterexample[충돌하면 파면이 늘 줄어드는 것은 아니다]
$P = \{0, 1, 2, 3, 4\}$이고 $F$의 값이 차례로 $0, 1, 3, 6, 0$인 꺾은선이라 합시다. 초깃값은 $x < 0$에서 $0$, $0 \le x < 1$에서 $4$, $x \ge 1$에서 $3$입니다. $0$에서 잰 기울기는 $1, \frac{3}{2}, 2, 0$이므로 $0$에서 $4$로 가는 도약은 빠르기 $0$인 파면 하나입니다. $4$에서 $3$으로 가는 도약의 빠르기는 $\frac{6 - 0}{3 - 4} = -6$입니다. 둘은 $t = \frac{1}{6}$에 $x = 0$에서 만납니다. 남는 도약은 $0$에서 $3$으로 가는 것이고, 기울기 $1$, $\frac{3}{2}$, $2$ 가운데 가장 작은 것이 $1$이므로 $0, 1, 2, 3$의 세 파면으로 갈라집니다. 빠르기는 $1$, $2$, $3$입니다. 파면은 둘에서 셋으로 늘고, 전변동은 $5$에서 $3$으로 줄었습니다.
:::

## 확인 질문

:::check[$f$가 단조증가하는 $P$-계단함수이면 충돌점은 많아야 몇 개인가?]
올라가는 도약만 있으므로 섞인 충돌이 없고, 충돌점마다 파면의 개수가 $1$ 이상 줍니다. 나가는 파면도 올라가는 도약이므로 이 성질이 이어집니다. 처음 파면의 개수를 $N \ge 1$이라 하면 파면이 모두 없어지지는 않으므로 충돌점은 $N - 1$개 이하입니다. $f$가 상수이면 충돌점이 없습니다.
:::

:::check[도약의 분해에서 최솟값을 주는 $p$ 가운데 $b$에서 먼 것을 고르면 어떻게 되는가?]
기울기가 같은 파면이 둘로 나뉘어 나란히 붙어 갑니다. 두 파면 사이의 구간은 늘 비어 있으므로 함수는 같습니다. 다만 (1)의 (i)의 순부등호가 깨지고, 파면의 개수를 세는 일이 번거로워집니다.
:::
