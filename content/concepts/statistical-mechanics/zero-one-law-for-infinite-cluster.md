---
title: 무한 덩어리의 0–1 법칙
title_en: Zero–One Law for the Infinite Cluster
aliases: [무한 덩어리의 존재, 스며들기의 0-1 법칙, zero-one law for percolation, existence of an infinite cluster]
kind: theorem
field: statistical-mechanics
msc: ["60K35", "60F20", "82B43"]
level: undergrad
summary: 격자 어딘가에 무한한 덩어리가 있을 확률은 0 이거나 1 이다. 원점의 덩어리가 무한할 확률이 0 이면 0 이고 양수이면 1 이다. 유한 개의 변을 바꾸어도 무한한 덩어리가 있는지는 달라지지 않는다는 것에서 나온다.
requires: [bernoulli-percolation, percolation-probability-and-critical-point, events-with-determined-probability, limits-preserve-inequalities, limit-of-sum-and-product, set-algebra-probability, counting-by-fibres, bounds-for-critical-probability, order-properties-of-reals]
proof: full
sources:
  - ref: bollobas-riordan-harris-kesten
    loc: "1절 Introduction, p.2"
    checked: original
    note: "(3)의 진술이 출처에 있다. 출처는 무한한 열린 덩어리가 있다는 사건의 확률이 콜모고로프의 0/1 법칙에 의해 0 이나 1 이라고 하고, 가산 합집합과 평행이동 불변으로 θ(p) 와 잇는다. 여기서는 콜모고로프의 법칙을 인용하지 않고, 유한 개의 변으로 정해지는 사건과 독립이라는 (2)를 이 사건 자신에 가까운 사건에 써서 증명한다."
  - ref: duminil-copin-sixty-years-percolation
    loc: "1.1절, p.2 의 둘째 문단"
    checked: original
    note: "추이적인 무한 그래프에서 임계 확률보다 작은 p 에서는 무한한 연결 성분이 있을 확률이 0, 큰 p 에서는 1 이라고 적는다. 여기서는 격자에서만 말한다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "1.3.3절, Theorem 1.10, Lemma 1.11 과 그 증명, p.15–16, Exercise 18, p.16"
    checked: original
    note: "출처는 무작위 덩어리 모형에서 평행이동에 불변인 사건의 확률이 0 이나 1 이라는 것을 보이고, 무한한 덩어리가 없다는 사건에 쓴다. 유한 개의 변으로 정해지는 사건으로 가까이 가서 확률과 그 제곱을 견주는 것(Exercise 18)은 (3)의 증명과 같은 발상이다. 무한한 덩어리가 하나뿐이라는 Theorem 1.10 의 결론은 여기서 다루지 않는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
격자 $(\mathbb{Z}^d, \mathbb{E}^d)$, $\Lambda_n$, $S_n$, 배열, $P_p$, 유한집합으로 정해지는 사건, 덩어리 $C(x)$와 $x \leftrightarrow \infty$는 [[bernoulli-percolation|베르누이 스며들기]]의 것이고, $\theta_d(p)$와 $p_c(d)$는 [[percolation-probability-and-critical-point|스며들 확률과 임계점]]의 것이다. 확률이 정해지는 사건은 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $d$는 자연수이고 $0 \le p \le 1$이다. $C(x)$가 무한집합인 $x \in \mathbb{Z}^d$가 있는 배열 전체의 집합을 $\mathcal{I}$라 하고, 이 사건이 일어날 때 **무한 덩어리가 있다**(there is an infinite cluster)고 한다.

1. (유한 개의 변) 두 배열 $\omega$, $\omega'$의 값이 다른 변이 유한 개이면, $\omega \in \mathcal{I}$인 것은 정확히 $\omega' \in \mathcal{I}$일 때이다.
2. (독립) $\mathcal{I}$의 확률이 정해지고, $\mathbb{E}^d$의 유한 부분집합으로 정해지는 모든 사건 $\mathcal{A}$에서 $P_p(\mathcal{I} \cap \mathcal{A}) = P_p(\mathcal{I})\,P_p(\mathcal{A})$이다.
3. (0–1 법칙) $\theta_d(p) = 0$이면 $P_p(\mathcal{I}) = 0$이고, $\theta_d(p) > 0$이면 $P_p(\mathcal{I}) = 1$이다. 따라서 $p < p_c(d)$이면 $P_p(\mathcal{I}) = 0$이고, $p > p_c(d)$이면 $P_p(\mathcal{I}) = 1$이다.
:::

:::english
The lattice $(\mathbb{Z}^d, \mathbb{E}^d)$, $\Lambda_n$, $S_n$, configurations, $P_p$, events determined by a finite set, the cluster $C(x)$ and $x \leftrightarrow \infty$ are those of the entry on Bernoulli percolation; $\theta_d(p)$ and $p_c(d)$ are those of the entry on the percolation probability and the critical point. Events with determined probability are those of the entry of that name. Here $d$ is a natural number and $0 \le p \le 1$. Let $\mathcal{I}$ be the set of all configurations for which there is $x \in \mathbb{Z}^d$ with $C(x)$ infinite; when this event occurs we say that **there is an infinite cluster**.

1. (Finitely many edges) If two configurations $\omega$, $\omega'$ differ at only finitely many edges, then $\omega \in \mathcal{I}$ if and only if $\omega' \in \mathcal{I}$.
2. (Independence) The probability of $\mathcal{I}$ is determined, and $P_p(\mathcal{I} \cap \mathcal{A}) = P_p(\mathcal{I})\,P_p(\mathcal{A})$ for every event $\mathcal{A}$ determined by a finite subset of $\mathbb{E}^d$.
3. (Zero–one law) If $\theta_d(p) = 0$, then $P_p(\mathcal{I}) = 0$; if $\theta_d(p) > 0$, then $P_p(\mathcal{I}) = 1$. Hence $P_p(\mathcal{I}) = 0$ if $p < p_c(d)$, and $P_p(\mathcal{I}) = 1$ if $p > p_c(d)$.
:::

## 직관

원점의 덩어리가 무한할 확률이 $\frac{1}{100}$이라고 합시다. 원점은 대개 갇혀 있습니다. 그러나 격자에는 점이 끝없이 많으므로, 어딘가에는 끝없이 뻗은 덩어리가 있으리라 기대할 만합니다. 이 정리는 그 기대가 확률 $1$로 맞다고 말합니다.

까닭은 이렇습니다. 어떤 유한한 구역의 변을 모두 다시 던져도 무한 덩어리가 있는지는 바뀌지 않습니다. 그러니 유한한 구역만 보아서는 $\mathcal{I}$에 대해 아무것도 알 수 없습니다. 그런데 $\mathcal{I}$는 유한한 구역만 보는 사건으로 얼마든지 가까이 어림할 수 있습니다. 스스로를 어림하는 사건과 독립이라면, 자기 자신과도 독립인 셈이고 $P(\mathcal{I}) = P(\mathcal{I})^2$입니다. 이 식의 답은 $0$과 $1$뿐입니다.

무한 덩어리가 몇 개인지는 이 정리가 말하지 않습니다.

## 증명

:::idea
무한 덩어리가 있다는 사건을 상자 $\Lambda_k$의 점에서 $S_n$까지 이어진다는 사건으로 두 번의 극한을 거쳐 어림한다.
:::

:::hint
정해진 유한집합 $F$의 변을 모두 닫아도 $\mathcal{I}$는 그대로입니다. $F$의 변을 닫은 배열로 읽은 사건은 $F$ 밖의 변으로 정해집니다.
:::

:::hint
$\theta_d(p) > 0$이면 $a = P_p(\mathcal{I})$는 양수입니다. $\mathcal{A}$를 $\mathcal{I}$에 가깝게 골라 (2)에 넣고 $a$와 $a^2$을 견주어 봅니다.
:::

:::proof
**(1)** $F$를 $\omega$와 $\omega'$의 값이 다른 변의 집합이라 하고, $\omega$의 값을 $F$에서 $0$으로 바꾼 배열을 $\omega_0$이라 하자. $\omega'$에서 같은 일을 해도 $\omega_0$을 얻는다. $\omega \in \mathcal{I}$인 것이 정확히 $\omega_0 \in \mathcal{I}$일 때임을 보이면 된다. $\omega_0 \le \omega$이므로 $C_{\omega_0}(x) \subseteq C_\omega(x)$이고, $\omega_0 \in \mathcal{I}$이면 $\omega \in \mathcal{I}$이다. 거꾸로 $C_\omega(x)$가 무한집합이라 하자. $x$와 $F$의 변의 끝점 전체로 된 유한집합을 $Z$라 하자. $y \in C_\omega(x)$이면 $y$에서 $x$로 가는 $\omega$의 열린 걸음이 있다. 이 걸음이 $F$의 변을 지나지 않으면 $y \in C_{\omega_0}(x)$이고, 지나면 처음으로 지나는 $F$의 변의 앞 끝점까지는 $\omega_0$에서도 열려 있으므로 $y \in C_{\omega_0}(z)$인 $z \in Z$가 있다. 따라서 $C_\omega(x)$는 $z \in Z$에 대한 $C_{\omega_0}(z)$들의 합집합에 포함된다. $\omega_0$의 덩어리는 동치류이므로 서로 다른 것끼리는 서로소이고, 서로소인 유한집합 유한 개의 합집합은 유한집합이다([[counting-by-fibres|섬유로 나누어 세기]]의 (4)). 따라서 어떤 $C_{\omega_0}(z)$는 무한집합이고 $\omega_0 \in \mathcal{I}$이다.

**어림하는 사건.** $0$ 이상인 정수 $k$와 $n \ge k$인 정수 $n$에 대하여 $\mathcal{J}_{k,n}$을 "어떤 $x \in \Lambda_k$가 $\Lambda_n$ 안에서 $S_n$과 이어진다"는 사건이라 하자. $\Lambda_n$ 안의 변으로 정해진다. $x \in \Lambda_k$에서 $\Lambda_{n-1}$ 밖의 점으로 가는 열린 걸음은 $\|\cdot\|_\infty$가 처음으로 $n$ 이상이 되는 점에서 $S_n$에 들고 그 앞의 점은 모두 $\Lambda_{n-1}$에 든다. 이웃한 두 점의 $\|\cdot\|_\infty$는 많아야 $1$만큼 다르기 때문이다. 따라서 $\mathcal{J}_{k,n+1} \subseteq \mathcal{J}_{k,n}$이다. $\mathcal{J}_k = \bigcap_{n \ge k} \mathcal{J}_{k,n}$으로 두면, $\mathcal{J}_k$는 $C(x)$가 무한집합인 $x \in \Lambda_k$가 있다는 사건이다. $C(x)$가 무한집합이면 $C(x)$는 $\Lambda_{n-1}$ 밖의 점을 가지므로 방금 본 것에 의해 모든 $\mathcal{J}_{k,n}$이 일어난다. 거꾸로 모든 $\mathcal{J}_{k,n}$이 일어나면 $\Lambda_k$가 유한집합이므로 어떤 $x \in \Lambda_k$는 끝없이 많은 $n$에서 $S_n$과 이어지고, $C(x)$는 무한집합이다. $\mathcal{J}_k$는 $k$가 커지면 늘어나고 합집합은 $\mathcal{I}$이다. 확률이 정해지는 사건의 (3)의 (iii)과 (4)의 (i), (iv)에 의해 $\mathcal{J}_k$와 $\mathcal{I}$의 확률이 정해지고
$$
\begin{gathered}
P_p(\mathcal{J}_k) = \lim_{n \to \infty} P_p(\mathcal{J}_{k,n}), \\
P_p(\mathcal{I}) = \lim_{k \to \infty} P_p(\mathcal{J}_k)
\end{gathered}
$$
이다.

**(2)** $\mathcal{A}$가 유한집합 $F$로 정해진다고 하자. 배열 $\omega$의 값을 $F$에서 $0$으로 바꾼 것을 $\omega_0$으로 쓰고 $\mathcal{J}'_{k,n} = \{\omega : \omega_0 \in \mathcal{J}_{k,n}\}$, $\mathcal{J}'_k = \{\omega : \omega_0 \in \mathcal{J}_k\}$로 둔다. $\mathcal{J}'_{k,n}$은 $\Lambda_n$ 안의 변 가운데 $F$에 들지 않는 것으로 정해지므로 베르누이 스며들기의 (2)에 의해 $P_p(\mathcal{J}'_{k,n} \cap \mathcal{A}) = P_p(\mathcal{J}'_{k,n})\,P_p(\mathcal{A})$이다. $\mathcal{J}'_{k,n}$과 $\mathcal{J}'_{k,n} \cap \mathcal{A}$는 $n$이 커지면 줄어들고 교집합은 $\mathcal{J}'_k$와 $\mathcal{J}'_k \cap \mathcal{A}$이다. $\mathcal{J}'_k$와 $\mathcal{J}'_k \cap \mathcal{A}$는 $k$가 커지면 늘어나고, (1)에 의해 $\omega_0 \in \mathcal{I}$인 것과 $\omega \in \mathcal{I}$인 것이 같은 말이므로 합집합은 $\mathcal{I}$와 $\mathcal{I} \cap \mathcal{A}$이다. 앞 문단과 같은 근거로 $n$을 키우고 다시 $k$를 키우면 $P_p(\mathcal{I} \cap \mathcal{A}) = P_p(\mathcal{I})\,P_p(\mathcal{A})$이다.

**(3)** $\theta_d(p) = 0$이라 하자. $\mathcal{J}_k$는 $x \in \Lambda_k$에 대한 $\{x \leftrightarrow \infty\}$들의 합집합이고 이 사건들의 확률은 모두 $\theta_d(p) = 0$이므로(베르누이 스며들기의 (5)의 (ii)) $P_p(\mathcal{J}_k) = 0$이고, 극한에서 $P_p(\mathcal{I}) = 0$이다.

$\theta_d(p) > 0$이라 하고 $a = P_p(\mathcal{I})$로 두자. $\{0 \leftrightarrow \infty\} \subseteq \mathcal{I}$이므로 $a \ge \theta_d(p) > 0$이다. $\varepsilon > 0$이라 하자. $P_p(\mathcal{J}_k) > a - \varepsilon$인 $k$를 잡고, $P_p(\mathcal{J}_{k,n}) < P_p(\mathcal{J}_k) + \varepsilon$인 $n \ge k$를 잡는다. $\mathcal{A} = \mathcal{J}_{k,n}$으로 두면 $P_p(\mathcal{A}) < a + \varepsilon$이다. $\mathcal{J}_k \subseteq \mathcal{I} \cap \mathcal{A}$이므로 (2)에 의해
$$
\begin{aligned}
a - \varepsilon &< P_p(\mathcal{I} \cap \mathcal{A}) \\
&= a\,P_p(\mathcal{A}) \\
&\le a(a + \varepsilon)
\end{aligned}
$$
이다. $\varepsilon$은 마음대로 고른 양수이므로 $a \le a^2$이고, $a > 0$이므로 $a \ge 1$이다. 확률은 $1$ 이하이므로 $a = 1$이다. 마지막 문장은 스며들 확률과 임계점의 (3)이다.
:::

## 예시와 반례

:::example[2차원의 p = 3/4]
[[bounds-for-critical-probability|임계 확률의 범위]]의 (2)에 의해 $\theta_2\bigl(\frac{3}{4}\bigr) > 0$이므로, 평면 격자의 변을 확률 $\frac{3}{4}$으로 열면 확률 $1$로 무한 덩어리가 있습니다. 그래도 원점이 거기에 들지 않을 확률은 $0$이 아닙니다. 원점에 붙은 네 변이 모두 닫혀 있을 확률만 해도 $\frac{1}{256}$입니다.
:::

:::counterexample[원점의 덩어리가 무한하다는 사건]
$\{0 \leftrightarrow \infty\}$에는 0–1 법칙이 성립하지 않습니다. $d = 2$, $p = \frac{3}{4}$이면 그 확률은 $0$보다 크고 $\frac{255}{256}$ 이하입니다. (1)이 무너지기 때문입니다. 원점에 붙은 네 변을 닫으면 이 사건은 일어나지 않습니다.
:::

## 확인 질문

:::check[p = 0 과 p = 1 에서 (3)은 무엇을 말하나요?]
$\theta_d(0) = 0$이므로 $P_0(\mathcal{I}) = 0$이고, $\theta_d(1) = 1$이므로 $P_1(\mathcal{I}) = 1$입니다. 모든 변이 닫히거나 모든 변이 열린 경우라 바로 알 수 있습니다.
:::

:::check[0–1 법칙이 임계 확률에서의 값도 정해 줄까요?]
아닙니다. $p = p_c(d)$에서 $P_p(\mathcal{I})$가 $0$이나 $1$이라는 것은 알지만, 어느 쪽인지는 $\theta_d(p_c(d))$가 $0$인지에 달려 있습니다. $d = 1$이면 $p_c(1) = 1$이고 거기서 확률은 $1$입니다.
:::
