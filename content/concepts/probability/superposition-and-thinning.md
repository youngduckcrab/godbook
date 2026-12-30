---
title: 겹치기와 솎아내기
title_en: Superposition and Thinning
aliases: [포아송 과정의 합, 포아송 과정의 분해, 독립인 두 포아송 과정, superposition of Poisson processes, thinning, splitting]
kind: theorem
field: probability
msc: ["60G55"]
level: undergrad
summary: "서로 독립인 두 포아송 과정을 합치면 비율이 더해진 포아송 과정이 되고, 도착마다 동전을 던져 둘로 가르면 서로 독립인 두 포아송 과정이 됨을 증명한다. 합친 과정에서 도착마다 어느 쪽에서 왔는지를 적은 표가 동전 던지기와 같은 확률을 가짐도 보인다."
requires: [poisson-process, arrival-times-of-a-poisson-process, path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, almost-sure-limits-and-expectations, independent-coordinates-and-transfer, poisson-distribution, binomial-coefficient, number-of-subsets-of-given-size, laws-of-exponential-function]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "5.4절 Exercices, Exercice 5.7, Exercice 5.8 (p.82); 4.1절, Proposition 4.1.3 (p.68)"
    checked: original
    note: "Exercice 5.7 이 독립인 두 포아송 과정을 겹친 것에 관한 문제이고, Exercice 5.8 이 도착마다 저마다 독립으로 확률 1/2(끝 물음에서는 1 − q)로 지우고 남은 것에 관한 문제이다. (1)과 (2)가 이 두 문제의 내용을 포함한다. (2)는 골라낸 것과 남은 것이 서로 독립이라는 것까지 결합 확률로 보인다. Proposition 4.1.3 은 독립인 두 포아송분포의 합이 모수를 더한 포아송분포라는 것이고, (1)의 증명은 증분마다 이 사실을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], 급수 표현의 족은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]], 확률이 정해지는 사건과 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $\pi^{\lambda}_F$, $P_{\lambda,\mathcal{T}}$, 다른 경로 공간에서 나타난 포아송 과정은 [[poisson-process|포아송 과정]], 이진 시각의 집합 $D$와 도착 시각은 [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]]의 것이다. $\mathcal{T}$는 $0$ 이상인 실수로 된 가산집합이고 $0 \in \mathcal{T}$이다. $P$는 $\mathcal{C}_{T_0,S_0}$ 위의 확률이고($T_0$은 가산집합, $S_0$은 공집합이 아닌 가산집합), 아래의 함수들은 $S_0^{T_0}$ 위에서 정의된다.

**서로 독립인 두 포아송 과정.** $\alpha$, $\beta$가 $0$ 이상인 실수이고 $A_t$, $B_t$($t \in \mathcal{T}$)가 $\mathbb{Z}_{\ge 0}$에 값을 갖는 함수라 하자. 사건 $\{A_t = a\}$, $\{B_t = b\}$들의 급수 표현의 족이 주어져 있고, $0$을 원소로 갖는 $\mathcal{T}$의 모든 유한 부분집합 $F$와 모든 $v, w : F \to \mathbb{Z}_{\ge 0}$에서
$$
\begin{aligned}
&P\Bigl(\bigcap_{t \in F} \{A_t = v(t),\ B_t = w(t)\}\Bigr) \\
&\quad = \pi^{\alpha}_F(v)\,\pi^{\beta}_F(w)
\end{aligned}
$$
일 때 $(A_t)$와 $(B_t)$를 비율이 $\alpha$, $\beta$인 **서로 독립인 포아송 과정**(independent Poisson processes)이라 한다. 한쪽의 값에 걸쳐 더하면 $(A_t)$와 $(B_t)$가 저마다 포아송 과정임을 알 수 있다. $P_{\alpha,\mathcal{T}}$와 $P_{\beta,\mathcal{T}}$에 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (2)의 (ii)를 쓰면 이런 쌍을 얻는다.

**표.** $0 \le p \le 1$이고 $q = 1 - p$라 하자. $(N_t)_{t \in \mathcal{T}}$가 비율이 $\lambda \ge 0$인 포아송 과정이고 $\eta_i$($i \in \mathbb{N}$)가 $\{0, 1\}$에 값을 갖는 함수이며, 사건 $\{\eta_i = 1\}$들의 급수 표현의 족이 주어져 있고, 위와 같은 모든 $F$와 $u : F \to \mathbb{Z}_{\ge 0}$, 모든 $n \in \mathbb{Z}_{\ge 0}$과 $e_1, \dots, e_n \in \{0, 1\}$에서
$$
\begin{aligned}
&P\Bigl(\bigcap_{t \in F} \{N_t = u(t)\} \cap \bigcap_{i=1}^{n} \{\eta_i = e_i\}\Bigr) \\
&\quad = \pi^{\lambda}_F(u)\,p^{k}q^{n-k}, \\
&\quad k = e_1 + \dots + e_n
\end{aligned}
$$
일 때, $(\eta_i)$를 $(N_t)$와 독립이고 $1$일 확률이 $p$인 **표**(marks)라 한다. $0^0 = 1$이다.

다음이 성립한다.

1. (겹치기) $(A_t)$와 $(B_t)$가 비율이 $\alpha$, $\beta$인 서로 독립인 포아송 과정이면 $(A_t + B_t)_{t \in \mathcal{T}}$는 비율이 $\alpha + \beta$인 포아송 과정이다.
2. (솎아내기) $(\eta_i)$가 비율이 $\lambda$인 포아송 과정 $(N_t)$와 독립이고 $1$일 확률이 $p$인 표라 하자.
   $$
   \begin{aligned}
   A_t &= |\{i \in \mathbb{N} : i \le N_t,\ \eta_i = 1\}|, \\
   B_t &= |\{i \in \mathbb{N} : i \le N_t,\ \eta_i = 0\}|
   \end{aligned}
   $$
   으로 정하면 $(A_t)$와 $(B_t)$는 비율이 $p\lambda$, $q\lambda$인 서로 독립인 포아송 과정이고 $A_t + B_t = N_t$이다. 표가 딸린 포아송 과정은 모든 $\lambda$, $p$, $\mathcal{T}$에 대하여 있다.
3. (도착의 출처) $D \subseteq \mathcal{T}$이고 $(A_t)$, $(B_t)$가 비율이 $\alpha > 0$, $\beta > 0$인 서로 독립인 포아송 과정이라 하자. $N_t = A_t + B_t$라 하고, $(N_t)$의 $i$번째 도착 시각이 $(A_t)$의 도착 시각 가운데 하나이면 $\varepsilon_i = 1$, 아니면 $\varepsilon_i = 0$으로 정한다. 그러면 $(\varepsilon_i)$는 $(N_t)$와 독립이고 $1$일 확률이 $\frac{\alpha}{\alpha + \beta}$인 표이다. 거의 확실히 $(A_t)$와 $(B_t)$는 같은 도착 시각을 갖지 않고, 모든 $t \in \mathcal{T}$에서 $A_t = |\{i \in \mathbb{N} : i \le N_t,\ \varepsilon_i = 1\}|$이다.
4. (먼저 오는 쪽) (3)에서 $(A_t)$와 $(B_t)$의 첫 도착 시각을 $T^A$, $T^B$라 하면, $0$ 이상인 모든 실수 $t$에서
   $$
   \begin{aligned}
   &P(T^A < T^B,\ \min\{T^A, T^B\} > t) \\
   &\quad = \frac{\alpha}{\alpha + \beta}\,\exp(-(\alpha + \beta)t)
   \end{aligned}
   $$
   이다. 특히 $P(T^A < T^B) = \frac{\alpha}{\alpha + \beta}$이다.
:::

:::english
Path spaces are as in the entry on path space over countably many times, families of series representations as in the entry on expectation on a path space, and events with determined probability and "almost surely" as in the entry on events with determined probability. $\pi^{\lambda}_F$, $P_{\lambda,\mathcal{T}}$ and Poisson processes on other path spaces are as in the entry on the Poisson process; the set $D$ of dyadic times and arrival times as in the entry on jumps and arrival times of a Poisson process. $\mathcal{T}$ is a countable set of real numbers at least $0$ with $0 \in \mathcal{T}$. $P$ is a probability on $\mathcal{C}_{T_0,S_0}$ ($T_0$ a countable set, $S_0$ a nonempty countable set), and the functions below are defined on $S_0^{T_0}$.

**Two independent Poisson processes.** Let $\alpha$, $\beta$ be real numbers at least $0$ and let $A_t$, $B_t$ ($t \in \mathcal{T}$) be functions with values in $\mathbb{Z}_{\ge 0}$. Suppose a family of series representations of the events $\{A_t = a\}$, $\{B_t = b\}$ is given and
$$
\begin{aligned}
&P\Bigl(\bigcap_{t \in F} \{A_t = v(t),\ B_t = w(t)\}\Bigr) \\
&\quad = \pi^{\alpha}_F(v)\,\pi^{\beta}_F(w)
\end{aligned}
$$
for every finite subset $F$ of $\mathcal{T}$ containing $0$ and all $v, w : F \to \mathbb{Z}_{\ge 0}$. Then $(A_t)$ and $(B_t)$ are called **independent Poisson processes** with rates $\alpha$, $\beta$. Summing over the values of one of them shows that each of $(A_t)$ and $(B_t)$ is a Poisson process. Applying (2)(ii) of the entry on independent coordinates and maps that transfer probability to $P_{\alpha,\mathcal{T}}$ and $P_{\beta,\mathcal{T}}$ gives such a pair.

**Marks.** Let $0 \le p \le 1$ and $q = 1 - p$. Let $(N_t)_{t \in \mathcal{T}}$ be a Poisson process with rate $\lambda \ge 0$ and let $\eta_i$ ($i \in \mathbb{N}$) be functions with values in $\{0, 1\}$. Suppose a family of series representations of the events $\{\eta_i = 1\}$ is given and
$$
\begin{aligned}
&P\Bigl(\bigcap_{t \in F} \{N_t = u(t)\} \cap \bigcap_{i=1}^{n} \{\eta_i = e_i\}\Bigr) \\
&\quad = \pi^{\lambda}_F(u)\,p^{k}q^{n-k}, \\
&\quad k = e_1 + \dots + e_n
\end{aligned}
$$
for all $F$ as above, all $u : F \to \mathbb{Z}_{\ge 0}$, all $n \in \mathbb{Z}_{\ge 0}$ and $e_1, \dots, e_n \in \{0, 1\}$. Then $(\eta_i)$ are called **marks** independent of $(N_t)$ that equal $1$ with probability $p$. Here $0^0 = 1$.

The following hold.

1. (Superposition) If $(A_t)$ and $(B_t)$ are independent Poisson processes with rates $\alpha$, $\beta$, then $(A_t + B_t)_{t \in \mathcal{T}}$ is a Poisson process with rate $\alpha + \beta$.
2. (Thinning) Let $(\eta_i)$ be marks independent of a Poisson process $(N_t)$ with rate $\lambda$ that equal $1$ with probability $p$. Put
   $$
   \begin{aligned}
   A_t &= |\{i \in \mathbb{N} : i \le N_t,\ \eta_i = 1\}|, \\
   B_t &= |\{i \in \mathbb{N} : i \le N_t,\ \eta_i = 0\}|.
   \end{aligned}
   $$
   Then $(A_t)$ and $(B_t)$ are independent Poisson processes with rates $p\lambda$, $q\lambda$, and $A_t + B_t = N_t$. A Poisson process with marks exists for all $\lambda$, $p$, $\mathcal{T}$.
3. (Origin of the arrivals) Let $D \subseteq \mathcal{T}$ and let $(A_t)$, $(B_t)$ be independent Poisson processes with rates $\alpha > 0$, $\beta > 0$. Let $N_t = A_t + B_t$, and put $\varepsilon_i = 1$ if the $i$-th arrival time of $(N_t)$ is one of the arrival times of $(A_t)$ and $\varepsilon_i = 0$ otherwise. Then $(\varepsilon_i)$ are marks independent of $(N_t)$ that equal $1$ with probability $\frac{\alpha}{\alpha + \beta}$. Almost surely $(A_t)$ and $(B_t)$ have no common arrival time, and $A_t = |\{i \in \mathbb{N} : i \le N_t,\ \varepsilon_i = 1\}|$ for all $t \in \mathcal{T}$.
4. (Which comes first) In (3), let $T^A$, $T^B$ be the first arrival times of $(A_t)$ and $(B_t)$. For every real $t$ at least $0$,
   $$
   \begin{aligned}
   &P(T^A < T^B,\ \min\{T^A, T^B\} > t) \\
   &\quad = \frac{\alpha}{\alpha + \beta}\,\exp(-(\alpha + \beta)t).
   \end{aligned}
   $$
   In particular $P(T^A < T^B) = \frac{\alpha}{\alpha + \beta}$.
:::

## 직관

한 가게에 문이 두 개 있고 두 문으로 들어오는 손님이 저마다 포아송 과정을 이룬다고 합시다. 두 문이 서로 영향을 주지 않으면 가게 전체의 손님도 포아송 과정이고, 단위 시간에 오는 손님 수의 평균은 두 평균의 합입니다. 이것이 겹치기입니다.

거꾸로 문이 하나인데 손님마다 동전을 던져 앞면이면 왼쪽, 뒷면이면 오른쪽 매장으로 보낸다고 합시다. 왼쪽 손님의 수가 포아송분포를 따르는 것은 그럴듯합니다. 뜻밖인 것은 왼쪽과 오른쪽의 수가 서로 독립이라는 것입니다. 전체 손님 수를 정해 놓으면 한쪽이 많을수록 다른 쪽이 적습니다. 그러나 전체 손님 수가 정해져 있지 않고 포아송분포를 따르면 이 영향이 꼭 상쇄됩니다. 식으로는 $\psi_{\lambda}(a + b)$에 이항분포의 확률을 곱한 것이 $a$의 식과 $b$의 식의 곱으로 갈라진다는 것입니다.

두 조작은 서로를 되돌립니다. 두 문으로 들어온 손님을 합쳐 놓고 온 차례대로 어느 문으로 왔는지만 적으면, 그 기록은 앞면의 확률이 $\tfrac{\alpha}{\alpha+\beta}$인 동전을 던져 적은 것과 구별할 수 없습니다.

## 증명

:::idea
(1)과 (2)는 증분마다 포아송분포의 식을 곱하고 더하면 된다. (3)은 직접 계산하지 않는다. (2)로 만든 쌍에서는 도착의 출처가 바로 처음에 던진 동전이고, 출처는 두 과정의 경로만으로 정해지므로, 같은 확률을 갖는 다른 쌍에서도 확률이 같다.
:::

:::hint
$\psi_{\mu}(a + b)\,C(a + b, a)\,p^a q^b$를 $\psi_{p\mu}(a)\,\psi_{q\mu}(b)$와 견주어 보자. $\exp(-\mu) = \exp(-p\mu)\exp(-q\mu)$이다.
:::

:::hint
(3)에서 $i$번째 도착이 든 폭 $2^{-m}$의 칸을 보자. $m$이 크면 그 칸에서 $(A_t)$와 $(B_t)$ 가운데 하나만 늘어난다.
:::

:::proof
[[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], [[expectation-on-a-path-space|경로 공간 위의 기댓값]], [[events-with-determined-probability|확률이 정해지는 사건]], [[almost-sure-limits-and-expectations|거의 확실한 극한과 기댓값]], [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 번호를 "경로 공간의 (n)", "기댓값의 (n)", "사건의 (n)", "극한의 (n)", "옮기기의 (n)"으로, [[poisson-process|포아송 과정]]과 [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]]의 번호를 "과정의 (n)", "도착의 (n)"으로 인용한다. $\psi_a$는 [[poisson-distribution|포아송분포]]이다. $F = \{t_0, \dots, t_n\}$, $0 = t_0 < \dots < t_n$이라 하고 $\Delta_j = t_j - t_{j-1}$로 쓴다. $u : F \to \mathbb{Z}_{\ge 0}$이 $u(t_0) = 0$이고 $u(t_0) \le \dots \le u(t_n)$일 때 알맞다고 하자. 알맞지 않으면 $\pi^{\lambda}_F(u) = 0$이다.

먼저 정의에 이어 적은 말을 확인한다. $\sum_w \pi^{\beta}_F(w) = 1$이므로 사건의 (4)의 (ii)에 의해 $P\bigl(\bigcap_{t \in F} \{A_t = v(t)\}\bigr) = \pi^{\alpha}_F(v)$이고, $(B_t)$에서도 같다. 옮기기의 (2)의 (ii)의 확률 $Q$에서 두 성분의 좌표가 정의의 등식을 만족한다는 것은 그 항목의 등식이다. 이 $Q$를 $Q_{\alpha,\beta}$로 쓴다. 이것은 시각이 $\mathcal{T}$이고 상태가 $\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$인 경로 공간 $\Omega_2$의 확률이다.

**(1)** $\{A_t + B_t = c\}$는 유한 개의 $\{A_t = a\} \cap \{B_t = c - a\}$의 합집합이므로 급수 표현의 족이 정해진다. $u : F \to \mathbb{Z}_{\ge 0}$에 대하여 $\bigcap_{t \in F} \{A_t + B_t = u(t)\}$의 확률은 $v + w = u$인 유한 개의 $(v, w)$에 걸친 $\pi^{\alpha}_F(v)\,\pi^{\beta}_F(w)$의 합이다. $u$가 알맞지 않으면 $v$나 $w$가 알맞지 않으므로 $0$이다. $u$가 알맞으면 $c_j = u(t_j) - u(t_{j-1})$로 두고 $v$의 증분 $a_j$를 $0 \le a_j \le c_j$에서 저마다 고르는 것과 같으므로 합은
$$
\prod_{j=1}^{n} \sum_{a=0}^{c_j} \psi_{\alpha\Delta_j}(a)\,\psi_{\beta\Delta_j}(c_j - a)
$$
이다. 안쪽 합은 $\psi_{(\alpha+\beta)\Delta_j}(c_j)$이다. $\alpha = 0$이거나 $\beta = 0$이면 분명하고, 아니면 $s = \alpha\Delta_j$, $t = (\alpha+\beta)\Delta_j$로 두어 시각의 집합이 $\{0, s, t\}$이고 비율이 $1$인 포아송 과정에서 $N_t = c_j$일 확률을 $N_s$의 값에 따라 나눈 것이기 때문이다(과정의 (2)의 (i)과 (4)). 따라서 확률은 $\pi^{\alpha+\beta}_F(u)$이다.

**(2)** $A_t + B_t = N_t$는 정의에서 나온다. $\{A_t = a,\ B_t = b\}$는 $N_t = a + b$이고 $\eta_1, \dots, \eta_{a+b}$ 가운데 꼭 $a$개가 $1$이라는 사건이므로 유한 개의 사건의 유한 번의 연산으로 얻고, $\{A_t = a\}$는 $b$에 걸친 그 합집합이다. 따라서 급수 표현의 족이 정해진다(기댓값의 (5)의 (ii), 사건의 (4)의 (iv)).

$v, w : F \to \mathbb{Z}_{\ge 0}$이라 하자. $(N_t)$에 대한 과정의 (4)에 의해 거의 확실히 $A_0 = B_0 = 0$이고 $A_t$와 $B_t$는 $t$에 따라 줄지 않으므로, $v$나 $w$가 알맞지 않으면 등식의 양쪽이 $0$이다. 둘 다 알맞다고 하고 $u = v + w$, $a_j = v(t_j) - v(t_{j-1})$, $b_j = w(t_j) - w(t_{j-1})$이라 하자. 모든 $t \in F$에서 $A_t = v(t)$이고 $B_t = w(t)$인 것은, 모든 $t \in F$에서 $N_t = u(t)$이고 $1 \le j \le n$인 모든 $j$에서 $u(t_{j-1}) < i \le u(t_j)$인 $a_j + b_j$개의 번호 $i$ 가운데 꼭 $a_j$개에서 $\eta_i = 1$인 것과 같다. 이런 $(e_i)_{i \le u(t_n)}$은 $\prod_{j=1}^{n} C(a_j + b_j, a_j)$개이고([[number-of-subsets-of-given-size|원소가 k개인 부분집합의 개수]]의 (2)) 저마다 확률이 $\pi^{\lambda}_F(u) \prod_{j=1}^{n} p^{a_j}q^{b_j}$이다. $\mu \ge 0$에 대하여 [[binomial-coefficient|이항계수]]의 (2), (6)과 [[laws-of-exponential-function]]의 (1)에 의해
$$
\begin{aligned}
&\psi_{\mu}(a + b)\,C(a + b, a)\,p^a q^b \\
&\ = \frac{\exp(-p\mu)\,(p\mu)^a}{a!} \\
&\qquad \cdot \frac{\exp(-q\mu)\,(q\mu)^b}{b!} \\
&\ = \psi_{p\mu}(a)\,\psi_{q\mu}(b)
\end{aligned}
$$
이므로, $\mu = \lambda\Delta_j$로 두어 곱하면 확률은 $\pi^{p\lambda}_F(v)\,\pi^{q\lambda}_F(w)$이다.

표가 있다는 것은 $P_{\lambda,\mathcal{T}}$와, 시각이 $\mathbb{N}$, 상태가 $\{0, 1\}$이고 좌표가 서로 독립이며 $1$일 확률이 모두 $p$인 확률(옮기기의 (1))에 옮기기의 (2)의 (i)을 써서 얻는다.

**(3)** $\Omega_2$의 경로 $z$의 두 성분의 경로를 $z'$, $z''$이라 하고 $z^{+} = z' + z''$이라 하자. $z'$, $z''$, $z^{+}$가 모두 셈 경로인 $z$를 **좋다**고 하자. $z$가 좋고 $z^{+}$의 $i$번째 도착 시각이 $z'$의 도착 시각 가운데 하나이면 $\varepsilon_i(z) = 1$, 그 밖의 모든 경우에 $\varepsilon_i(z) = 0$으로 둔다. (1)과 도착의 (1), (6)에 의해 $Q_{\alpha,\beta}$에 대하여 거의 확실히 $z$는 좋다.

*좋은 경로의 모양.* $z$가 좋다고 하고 $z^{+}$의 $i$번째 도착 시각을 $\tau$라 하자. $m$이 크면 $\tau$를 품은 폭 $2^{-m}$의 칸의 $z^{+}$의 증분은 $1$이므로, 그 칸에서 $z'$과 $z''$ 가운데 꼭 하나가 $1$만큼 늘어난다. $z'$이 늘어나는 $m$이 끝없이 많으면 그 칸마다 $z'$의 도착 시각이 있고(도착의 (2)의 (ii)), $z'$의 도착 시각은 유계인 구간에 유한 개이므로 $\tau$가 $z'$의 도착 시각이다. $z'$의 도착 시각이 $\tau$이면 모든 칸에서 $z'$이 늘어난다. $z''$에서도 같다. 따라서 $\tau$는 $z'$과 $z''$ 가운데 꼭 하나의 도착 시각이고, $\varepsilon_i(z) = 1$인 것은 정확히 충분히 큰 모든 $m$에서 그 칸의 $z'$의 증분이 $1$일 때이다. 거꾸로 $z'$이나 $z''$의 도착 시각을 품은 칸에서는 $z^{+}$가 늘어나므로 그것은 $z^{+}$의 도착 시각이다. 그러므로 $z'$과 $z''$에는 공통인 도착 시각이 없고, $z'$의 도착 시각은 $z^{+}$의 도착 시각 가운데 $\varepsilon_i(z) = 1$인 것 전체이며, 도착의 (2)의 (ii)에 의해 모든 $t \in \mathcal{T}$에서
$$
\begin{aligned}
&z'(t) \\
&\ = |\{i \in \mathbb{N} : i \le z^{+}(t),\ \varepsilon_i(z) = 1\}|
\end{aligned}
$$
이다.

*족.* $H_{i,m}$을 어떤 $k \in \mathbb{N}$에서 $z^{+}((k-1)2^{-m}) < i \le z^{+}(k2^{-m})$이고 $z'(k2^{-m}) - z'((k-1)2^{-m}) \ge 1$인 $z$의 집합이라 하자. 유한 시각으로 정해지는 집합의 가산 합집합이므로 급수 표현의 족이 정해지고, 방금 본 것에 의해 거의 확실히 모든 $i$에서 $H_{i,m}$의 지시함수는 $m$이 커질 때 $\varepsilon_i$로 수렴한다. 극한의 (7)을 (5)의 가정으로 써서 $Q_{\alpha,\beta}$에 대한 $\{\varepsilon_i = 1\}$들의 급수 표현의 족을 얻는다.

*확률.* $\lambda = \alpha + \beta$, $p = \alpha/\lambda$라 하자. (2)에 의해 어떤 경로 공간의 확률 $P_1$에 대하여 비율이 $\lambda$인 포아송 과정 $(N'_t)$와 독립이고 $1$일 확률이 $p$인 표 $(\eta_i)$가 있고, 그것으로 만든 $(A'_t)$, $(B'_t)$는 비율이 $\alpha$, $\beta$인 서로 독립인 포아송 과정이다. $\Theta_1(y)(t) = (A'_t(y), B'_t(y))$는 $P_1$과 $Q_{\alpha,\beta}$에 대하여, $\Theta(x)(t) = (A_t(x), B_t(x))$는 $P$와 $Q_{\alpha,\beta}$에 대하여 옮기기의 (3)의 가정을 만족한다. 정의의 등식이 그 (b)이다. $P_1$에 대하여 거의 확실히 $z = \Theta_1(y)$는 좋다. 이때 $z^{+}(t) = N'_t(y)$이고, $i$번째 도착 시각 $\tau$를 품은 칸에서 $N'$의 값은 $m$이 크면 $i - 1$에서 $i$로 바뀌므로, 그 칸에서 $A'$이 늘어나는 것은 정확히 $\eta_i(y) = 1$일 때이다. 곧 거의 확실히 모든 $i$에서 $\varepsilon_i(\Theta_1(y)) = \eta_i(y)$이다.

$u : F \to \mathbb{Z}_{\ge 0}$과 $e_1, \dots, e_n \in \{0, 1\}$에 대하여 모든 $t \in F$에서 $z^{+}(t) = u(t)$이고 $1 \le i \le n$에서 $\varepsilon_i(z) = e_i$인 $z$의 집합을 $E'$이라 하자. $Q_{\alpha,\beta}(E')$은 정해지고 옮기기의 (3)의 (iii)에 의해
$$
\begin{aligned}
&P(\Theta^{-1}(E')) = Q_{\alpha,\beta}(E') \\
&\quad = P_1(\Theta_1^{-1}(E')) = \pi^{\lambda}_F(u)\,p^k q^{n-k}
\end{aligned}
$$
이다($k = e_1 + \dots + e_n$). 여기서 $n$은 $F$의 원소의 개수와 관계없는 정수이다. 진술의 $\varepsilon_i$는 거의 확실히 $\varepsilon_i(\Theta(x))$이므로 $(\varepsilon_i)$는 $(N_t)$와 독립인 표이다. 나머지는 좋은 경로의 모양에서 나온다.

**(4)** (3)의 조건이 성립하는 $x$에서 $(N_t)$의 첫 도착 시각은 $\min\{T^A, T^B\}$이고, $\varepsilon_1 = 1$인 것은 정확히 $T^A < T^B$일 때이다. 이 첫 도착 시각을 $T_1$이라 하자. 셈 경로에서 $s \in D$이면 $N_s = 0$은 $T_1 > s$와 같으므로(도착의 (2)의 (ii)), $s \ge t$이면 거의 확실히 $\{N_s = 0\} \subseteq \{T_1 > t\}$이고 $s \le t$이면 거의 확실히 $\{T_1 > t\} \subseteq \{N_s = 0\}$이다. (3)에서 $F = \{0, s\}$, $u = 0$, $n = 1$로 두면 $P(\varepsilon_1 = 1,\ N_s = 0) = \frac{\alpha}{\lambda}\exp(-\lambda s)$이다. $s$를 $D$에서 $t$의 양쪽으로 다가가게 하고 사건의 (5)의 (i)로 끼우면 등식이 나온다. $t = 0$이면 $s > 0$과 $s = 0$으로 끼운다. $T_1 > 0$이므로 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[두 종류의 전화]
상담 전화가 한 시간에 비율 $2$로, 광고 전화가 비율 $1$로 서로 독립인 포아송 과정에 따라 걸려 온다고 합시다. 전화 전체는 비율 $3$의 포아송 과정이고, 한 시간 동안 전화가 한 통도 없을 확률은 $e^{-3} \approx 0.050$입니다. 다음 전화가 상담 전화일 확률은 $\tfrac{2}{3}$이고, 다음 세 통이 모두 광고 전화일 확률은 $(\tfrac{1}{3})^3 = \tfrac{1}{27}$입니다.
:::

:::example[물건을 사는 손님]
손님이 비율 $\lambda = 10$으로 오고 저마다 확률 $\tfrac{3}{10}$으로 물건을 산다고 합시다. 물건을 사는 손님은 비율 $3$, 사지 않는 손님은 비율 $7$의 포아송 과정이고 둘은 서로 독립입니다. 한 시간 동안 물건을 산 손님이 다섯이었다는 것을 알아도 그냥 나간 손님의 수의 분포는 $\psi_7$ 그대로입니다.
:::

:::counterexample[번갈아 솎아내기]
동전을 던지지 않고 홀수 번째 도착만 남긴다고 합시다. 남은 것의 횟수를 $(A_t)$라 하면 $t > 0$에서 $\{A_t = 0\}$은 $\{N_t = 0\}$이고 $\{A_t = 1\}$은 $\{N_t = 1\} \cup \{N_t = 2\}$입니다. $\mu = \lambda t > 0$이라 하면 확률은 $e^{-\mu}$과 $e^{-\mu}(\mu + \tfrac{1}{2}\mu^2)$입니다. $A_t$가 포아송분포를 따른다면 첫째 확률에서 모수는 $\mu$이고 둘째 확률은 $e^{-\mu}\mu$이어야 하므로 어긋납니다. 남기는 규칙이 과정과 독립인 동전이라는 것이 (2)에서 쓰입니다.
:::

:::counterexample[독립이 아닌 두 과정의 합]
$(A_t)$가 비율이 $1$인 포아송 과정이고 $B_t = A_t$라 합시다. 둘은 저마다 비율이 $1$인 포아송 과정이지만 합 $2A_t$는 짝수만 값으로 갖습니다. $P(A_1 + B_1 = 1) = 0$이고 $\psi_2(1) > 0$이므로 비율이 $2$인 포아송 과정이 아닙니다.
:::

## 확인 질문

:::check[(2)에서 $p = 1$이나 $\lambda = 0$이면 무엇을 말하는가?]
$p = 1$이면 거의 확실히 모든 표가 $1$이므로 $A_t = N_t$이고 $B_t = 0$입니다. $(B_t)$는 비율이 $0$인 포아송 과정이고 $\pi^{0}_F(w)$는 $w = 0$일 때만 $1$이므로 독립의 등식도 성립합니다. $\lambda = 0$이면 도착이 없어 두 과정이 모두 거의 확실히 $0$입니다.
:::

:::check[(4)에서 $T^A < T^B$라는 사실을 알면 첫 도착까지의 시간에 관해 무엇을 알게 되는가?]
아무것도 알게 되지 않습니다. 등식의 오른쪽이 $P(T^A < T^B)$와 $P(\min\{T^A, T^B\} > t)$의 곱이기 때문입니다. 비율이 큰 쪽이 먼저 왔다고 해서 더 빨리 온 것은 아닙니다.
:::
