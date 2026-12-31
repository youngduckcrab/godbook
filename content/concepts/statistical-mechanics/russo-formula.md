---
title: 러소 공식
title_en: Russo's Formula
aliases: [러소의 공식, 결정적인 변, 마르굴리스-러소 공식, Russo formula, Margulis-Russo formula, pivotal edge]
kind: theorem
field: statistical-mechanics
msc: ["60K35", "60C05"]
level: undergrad
summary: 증가사건의 확률을 변이 열릴 확률 p 로 미분하면, 그 변 하나가 사건이 일어나는지를 결정하는 변의 평균 개수가 된다. 일반적인 함수의 기댓값에서는 도함수가 변의 상태와의 공분산의 합으로 나온다.
requires: [bernoulli-percolation, holley-inequality, expectation, covariance-and-correlation, derivative, derivative-rules, sum-over-a-finite-set, continuous-function, polynomials-and-polynomial-functions, limits-preserve-inequalities, sequences-and-continuity]
proof: full
sources:
  - ref: duminil-copin-tassion-percolation-zd
    loc: "2.2절 Proof of Item 2, Lemma 2.1 의 증명의 첫 두 식, p.4"
    checked: original
    note: "원점이 상자의 가장자리와 이어진다는 사건에 (2)와 (3)의 둘째 식을 쓴다. 출처는 공식을 Grimmett 의 책에서 인용하고 증명하지 않는다. 결정적인 변의 정의는 출처와 같다. 여기서는 (4)를 먼저 증명하고 거기서 (2)를 얻는다."
  - ref: duminil-copin-ising-potts-lectures
    loc: "2.2절, 식 (DF), p.24"
    checked: original
    note: "(4)가 이 식이다. 출처는 유한 개의 변에 달린 함수의 기댓값을 바로 미분하면 얻는다고 적고, 2.2.1절에서 결정적인 변의 공식 대신 이 식을 쓴다."
  - ref: duminil-copin-sixty-years-percolation
    loc: "3.1절, 식 (4), p.10"
    checked: original
    note: "(4)와 같은 식을 기댓값을 미분해 얻는다고 적고, 정사각형을 가로로 건너는 사건에 쓴다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
바탕 그래프 $(V, E)$, $P_p$, 유한집합으로 정해지는 사건, 증가사건은 [[bernoulli-percolation|베르누이 스며들기]]의 것이다. 배열 $\omega$의 값을 변 $e$에서 $1$로 바꾼 배열을 $\omega^{e+}$, $0$으로 바꾼 배열을 $\omega^{e-}$로 쓴다([[holley-inequality|홀리 부등식]]에서와 같다). $F$는 $E$의 유한 부분집합이고 $\mathcal{A}$는 $F$로 정해지는 증가사건이다.

**결정적인 변.** $\omega^{e+} \in \mathcal{A}$이고 $\omega^{e-} \notin \mathcal{A}$일 때 변 $e$가 배열 $\omega$에서 $\mathcal{A}$에 대하여 **결정적**(pivotal)이라 한다. 이 사건을 $\operatorname{Piv}_e(\mathcal{A})$로 쓴다.

1. (변 하나) $\operatorname{Piv}_e(\mathcal{A})$는 $F - \{e\}$로 정해지고, $e \notin F$이면 공집합이다. $e \in F$이면
   $$
   \begin{aligned}
   &P_p\bigl(\operatorname{Piv}_e(\mathcal{A}) \cap \mathcal{A}\bigr) \\
   &\quad = p\,P_p\bigl(\operatorname{Piv}_e(\mathcal{A})\bigr), \\
   &P_p\bigl(\operatorname{Piv}_e(\mathcal{A}) - \mathcal{A}\bigr) \\
   &\quad = (1 - p)\,P_p\bigl(\operatorname{Piv}_e(\mathcal{A})\bigr)
   \end{aligned}
   $$
   이다.
2. (러소 공식) $p$에 $P_p(\mathcal{A})$를 대응시키는 $[0, 1]$ 위의 함수는 미분가능하고, $0 \le p \le 1$인 모든 $p$에서
   $$
   \frac{d}{dp} P_p(\mathcal{A}) = \sum_{e \in F} P_p\bigl(\operatorname{Piv}_e(\mathcal{A})\bigr)
   $$
   이다. $p = 0$과 $p = 1$에서는 $[0, 1]$ 위의 함수의 미분계수이다.
3. (사건의 안과 밖) $0 < p \le 1$이면 이 도함수는 $\dfrac{1}{p} \displaystyle\sum_{e \in F} P_p\bigl(\operatorname{Piv}_e(\mathcal{A}) \cap \mathcal{A}\bigr)$이고, $0 \le p < 1$이면 $\dfrac{1}{1 - p} \displaystyle\sum_{e \in F} P_p\bigl(\operatorname{Piv}_e(\mathcal{A}) - \mathcal{A}\bigr)$이다.
4. (일반 함수) $f : \{0, 1\}^F \to \mathbb{R}$라 하고, 질량이 $p^{o(u)}(1 - p)^{|F| - o(u)}$인 $\{0, 1\}^F$ 위의 확률의 [[expectation|기댓값]]을 $\mathbb{E}_p$로 쓴다($o(u)$는 $u$의 값이 $1$인 변의 개수이다). $e \in F$에 대하여 $X_e(u) = u(e)$로 두면, $0 < p < 1$일 때
   $$
   \begin{aligned}
   &\frac{d}{dp} \mathbb{E}_p(f) \\
   &\quad = \frac{1}{p(1 - p)} \sum_{e \in F} \operatorname{Cov}(f, X_e)
   \end{aligned}
   $$
   이다. 공분산은 같은 확률의 것이다([[covariance-and-correlation|공분산과 상관계수]]).
:::

:::english
Underlying graphs $(V, E)$, $P_p$, events determined by a finite set, and increasing events are those of the entry on Bernoulli percolation. Write $\omega^{e+}$ for the configuration obtained from $\omega$ by changing the value at the edge $e$ to $1$, and $\omega^{e-}$ for the one obtained by changing it to $0$ (as in the entry on Holley's inequality). The set $F$ is a finite subset of $E$ and $\mathcal{A}$ is an increasing event determined by $F$.

**Pivotal edges.** When $\omega^{e+} \in \mathcal{A}$ and $\omega^{e-} \notin \mathcal{A}$, the edge $e$ is said to be **pivotal** for $\mathcal{A}$ in the configuration $\omega$. This event is written $\operatorname{Piv}_e(\mathcal{A})$.

1. (One edge) The event $\operatorname{Piv}_e(\mathcal{A})$ is determined by $F - \{e\}$, and is empty if $e \notin F$. If $e \in F$, then
   $$
   \begin{aligned}
   &P_p\bigl(\operatorname{Piv}_e(\mathcal{A}) \cap \mathcal{A}\bigr) \\
   &\quad = p\,P_p\bigl(\operatorname{Piv}_e(\mathcal{A})\bigr), \\
   &P_p\bigl(\operatorname{Piv}_e(\mathcal{A}) - \mathcal{A}\bigr) \\
   &\quad = (1 - p)\,P_p\bigl(\operatorname{Piv}_e(\mathcal{A})\bigr).
   \end{aligned}
   $$
2. (Russo's formula) The function on $[0, 1]$ sending $p$ to $P_p(\mathcal{A})$ is differentiable, and for every $p$ with $0 \le p \le 1$,
   $$
   \frac{d}{dp} P_p(\mathcal{A}) = \sum_{e \in F} P_p\bigl(\operatorname{Piv}_e(\mathcal{A})\bigr).
   $$
   At $p = 0$ and $p = 1$ this is the derivative of a function on $[0, 1]$.
3. (Inside and outside the event) This derivative equals $\dfrac{1}{p} \displaystyle\sum_{e \in F} P_p\bigl(\operatorname{Piv}_e(\mathcal{A}) \cap \mathcal{A}\bigr)$ if $0 < p \le 1$, and $\dfrac{1}{1 - p} \displaystyle\sum_{e \in F} P_p\bigl(\operatorname{Piv}_e(\mathcal{A}) - \mathcal{A}\bigr)$ if $0 \le p < 1$.
4. (General functions) Let $f : \{0, 1\}^F \to \mathbb{R}$, and write $\mathbb{E}_p$ for the expectation of the probability on $\{0, 1\}^F$ with masses $p^{o(u)}(1 - p)^{|F| - o(u)}$, where $o(u)$ is the number of edges at which $u$ has the value $1$. With $X_e(u) = u(e)$ for $e \in F$, if $0 < p < 1$ then
   $$
   \begin{aligned}
   &\frac{d}{dp} \mathbb{E}_p(f) \\
   &\quad = \frac{1}{p(1 - p)} \sum_{e \in F} \operatorname{Cov}(f, X_e).
   \end{aligned}
   $$
   The covariances are those of the same probability.
:::

## 직관

$p$를 아주 조금 올리면 닫혀 있던 변 몇 개가 새로 열립니다. 대부분의 변은 열려도 아무 일이 없습니다. 이미 사건이 일어났거나, 그 변 하나로는 모자라기 때문입니다. 사건을 새로 일어나게 하는 것은 "이 변만 열리면 된다"는 처지에 있는 변, 곧 결정적인 변입니다. 그래서 확률이 늘어나는 빠르기는 결정적인 변의 평균 개수입니다.

투표에 견주면, 다른 사람들의 표가 똑같이 갈려 내 한 표가 결과를 정하는 경우가 결정적인 경우입니다. 내가 어느 쪽에 투표하는지와는 관계가 없으므로 결정적이라는 사건은 그 변 자신의 상태와 독립입니다. (1)이 이 말이고, (3)은 거기서 바로 나옵니다.

이 공식의 쓸모는 확률의 변화를 모양의 문제로 바꾸는 데 있습니다. 결정적인 변이 많다는 것을 그림에서 보이면 확률이 빨리 커진다는 부등식을 얻습니다.

## 증명

:::idea
질량 $p^{o(u)}(1 - p)^{|F| - o(u)}$을 $p$로 미분하면 열린 변의 개수에서 평균을 뺀 것이 곱해진다. 그 차이를 변마다 나누면 공분산이 나온다.
:::

:::hint
$o(u) - |F|p = \sum_{e \in F} (u(e) - p)$입니다. 이것으로 (4)를 얻고, $f$에 $\mathcal{A}$의 지시함수를 넣습니다.
:::

:::hint
$X_e$와 나머지 변은 독립입니다. $\operatorname{Cov}(\chi, X_e)$를 $e$가 열린 경우와 닫힌 경우로 나누어 봅니다.
:::

:::proof
**(1)** $\omega^{e+}$과 $\omega^{e-}$는 $\omega$의 $e$에서의 값과 관계없고, $\mathcal{A}$에 드는지는 $F$에서의 값으로 정해지므로 $\operatorname{Piv}_e(\mathcal{A})$는 $F - \{e\}$로 정해진다. $e \notin F$이면 $\omega^{e+}$과 $\omega^{e-}$의 $F$에서의 값이 같으므로 둘 다 $\mathcal{A}$에 들거나 둘 다 들지 않는다. $e \in F$이고 $e$가 결정적이라 하자. $\omega(e) = 1$이면 $\omega = \omega^{e+} \in \mathcal{A}$이고, $\omega(e) = 0$이면 $\omega = \omega^{e-} \notin \mathcal{A}$이다. 따라서 $\operatorname{Piv}_e(\mathcal{A}) \cap \mathcal{A}$는 $e$가 결정적이고 열려 있는 사건, $\operatorname{Piv}_e(\mathcal{A}) - \mathcal{A}$는 결정적이고 닫혀 있는 사건이다. 베르누이 스며들기의 (2)를 $F - \{e\}$와 $\{e\}$에 쓰면 두 식을 얻는다.

**(4)** $N = |F|$라 하고 $m_p(u) = p^{o(u)}(1 - p)^{N - o(u)}$로 쓰면 $\mathbb{E}_p(f) = \sum_{u} f(u)\,m_p(u)$는 $p$의 다항함수이다. $0 < p < 1$이면 곱의 법칙과 거듭제곱의 미분에 의해
$$
\begin{aligned}
&\frac{d}{dp} m_p(u) \\
&\quad = \Bigl(\frac{o(u)}{p} - \frac{N - o(u)}{1 - p}\Bigr) m_p(u) \\
&\quad = \frac{o(u) - Np}{p(1 - p)}\, m_p(u)
\end{aligned}
$$
이다. $o(u) = 0$이나 $o(u) = N$이어도 맞다. $o(u) - Np = \sum_{e \in F} (X_e(u) - p)$이고 $\mathbb{E}_p(X_e) = p$이므로
$$
\begin{aligned}
&\frac{d}{dp} \mathbb{E}_p(f) \\
&\quad = \frac{1}{p(1 - p)} \sum_{e \in F} \mathbb{E}_p\bigl(f \cdot (X_e - p)\bigr)
\end{aligned}
$$
이고, $\mathbb{E}_p\bigl(f \cdot (X_e - p)\bigr) = \mathbb{E}_p(f X_e) - \mathbb{E}_p(f)\,\mathbb{E}_p(X_e) = \operatorname{Cov}(f, X_e)$이다(공분산과 상관계수의 (2)).

**(2)** $\mathcal{A} = [W]_F$라 하고 $f$를 $W$의 지시함수라 하면 $P_p(\mathcal{A}) = \mathbb{E}_p(f)$이다. $0 < p < 1$이고 $e \in F$라 하자. $f(X_e - p)$의 기댓값을 $e$가 열린 배열과 닫힌 배열로 나누어 더한다. $e$ 밖의 값이 $v \in \{0, 1\}^{F - \{e\}}$인 두 배열을 $v^+$($e$에서 $1$), $v^-$($e$에서 $0$)라 하고 $F - \{e\}$에서의 $v$의 질량을 $m'(v)$라 하면
$$
\begin{aligned}
&\mathbb{E}_p\bigl(f \cdot (X_e - p)\bigr) \\
&\quad = \sum_v m'(v)\bigl(p\,f(v^+)(1 - p) \\
&\qquad\qquad - (1 - p)\,f(v^-)\,p\bigr) \\
&\quad = p(1 - p) \\
&\qquad \cdot \sum_v m'(v)\bigl(f(v^+) - f(v^-)\bigr)
\end{aligned}
$$
이다. $\mathcal{A}$가 증가사건이므로 $f(v^+) - f(v^-)$는 $v^+ \in W$이고 $v^- \notin W$이면 $1$, 아니면 $0$이다. 따라서 마지막 합은 $P_p(\operatorname{Piv}_e(\mathcal{A}))$이고, (4)에 의해 (2)의 식을 얻는다. 식의 두 쪽은 $p$의 다항함수를 $[0, 1]$로 제한한 것이고(베르누이 스며들기의 (1)), 다항함수의 도함수는 다항함수이다([[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (2)). 둘 다 $[0, 1]$에서 연속이고 $0 < p < 1$에서 같으므로 $0$과 $1$로 수렴하는 수열을 넣으면 $p = 0$, $1$에서도 같다.

**(3)** (1)의 두 식을 $p$와 $1 - p$로 나누어 (2)에 넣는다.
:::

## 예시와 반례

:::example[변 N 개 가운데 하나라도 열릴 사건]
$|F| = N$이고 $\mathcal{A}$가 "$F$에 열린 변이 있다"이면 $P_p(\mathcal{A}) = 1 - (1 - p)^N$이고 도함수는 $N(1 - p)^{N-1}$입니다. 변 $e$가 결정적인 것은 나머지 $N - 1$개가 모두 닫혀 있을 때이므로 확률이 $(1 - p)^{N-1}$이고, $N$개를 더하면 같은 값입니다.
:::

:::example[모두 열려야 하는 사건]
$\mathcal{A}$가 "$F$의 변이 모두 열려 있다"이면 $P_p(\mathcal{A}) = p^N$이고, $e$가 결정적일 확률은 $p^{N-1}$입니다. $p = 0$에서 도함수는 $N = 1$이면 $1$, $N \ge 2$이면 $0$입니다. $0^0 = 1$이므로 공식도 같은 값을 줍니다.
:::

:::counterexample[증가하지 않는 사건에 그대로 쓰면]
변이 하나이고 $\mathcal{A}$가 "그 변이 닫혀 있다"이면 $P_p(\mathcal{A}) = 1 - p$의 도함수는 $-1$입니다. $\omega^{e+} \in \mathcal{A}$이고 $\omega^{e-} \notin \mathcal{A}$인 배열은 없으므로 (2)의 오른쪽은 $0$입니다. 공식은 증가사건이라는 조건 없이는 성립하지 않습니다. 이 사건에서도 (4)는 맞습니다. $\operatorname{Cov}(1 - X_e, X_e) = -p(1 - p)$입니다.
:::

## 확인 질문

:::check[공집합과 전체 사건에서 공식은 무엇을 말하나요?]
두 사건 모두 확률이 $p$와 관계없어 도함수가 $0$입니다. 어느 배열에서도 결정적인 변이 없으므로 오른쪽도 $0$입니다.
:::

:::check[평면 격자에서 원점이 S₁ 과 이어지는 사건의 결정적인 변의 평균 개수는 p = 1/2 에서 얼마일까요?]
$P_p(0 \leftrightarrow S_1) = 1 - (1 - p)^4$의 도함수 $4(1 - p)^3$의 값이므로 $4 \cdot \frac{1}{8} = \frac{1}{2}$입니다.
:::
