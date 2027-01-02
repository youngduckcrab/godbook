---
title: 증분이 유계인 마팅게일과 조건부 보렐–칸텔리
title_en: Martingales with Bounded Increments and the Conditional Borel–Cantelli Lemma
aliases: ["레비의 보렐–칸텔리 정리", "조건부 보렐–칸텔리 보조정리", "이차변동과 마팅게일의 수렴", "Lévy's extension of the Borel–Cantelli lemmas", "conditional Borel–Cantelli lemma"]
kind: theorem
field: probability
msc: ["60G42", "60F15", "60F20"]
level: grad
summary: "한 걸음의 크기가 유계인 마팅게일은 거의 확실히 수렴하거나 위로도 아래로도 유계가 아님을 증명한다. 여기서 사건이 끝없이 많이 일어나는 것과 조건부 확률의 합이 발산하는 것이 거의 확실히 같다는 정리를 얻고, 예측가능한 이차변동이 유계인 곳에서 마팅게일이 수렴함을 보인다."
requires: [filtration-and-martingale, martingale-transform, stopping-time-sigma-algebra, optional-sampling-theorem, doob-decomposition, almost-sure-martingale-convergence, conditional-expectation-given-a-sigma-algebra, properties-of-conditional-expectation, probability-space, lp-seminorm-on-a-probability-space, finite-sum-of-reals, monotone-convergence-theorem-for-integrals, markov-inequality-and-null-integral]
proof: full
sources:
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/Martingale/BorelCantelli.lean:164, 210, 296, 346"
    checked: original
    note: "라이브러리의 164행은 증분이 유계인 하방 마팅게일에서 위로 유계인 것과 수렴하는 것이 거의 확실히 같다는 정리이고, 210행은 마팅게일에서 위로 유계인 것과 아래로 유계인 것이 거의 확실히 같다는 정리이다. 296행은 증분이 유계이고 줄지 않는 적응된 열이 무한대로 가는 것과 그 예측가능한 부분이 무한대로 가는 것이 거의 확실히 같다는 정리이며, 346행은 이 항목의 (2)에 해당한다. 라이브러리는 증분의 절댓값이 유계라고 가정하고, 이 항목의 (1)의 (i)은 위쪽의 유계만 가정한다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 8.2절 Theorem 8.10, Theorem 8.11 (p.122); 4절 Example 4.5 (p.110); 2장 7.2절 Proposition 7.10 (p.52–53)"
    checked: original
    note: "Theorem 8.10 은 증분의 제곱의 기댓값의 합이 유한할 때의 수렴이다. 이 항목의 (3)은 점마다의 유계를 쓰는 꼴이다. Theorem 8.11 은 독립이고 평균이 0 인 항의 급수에서, 분산의 합이 유한하면 거의 확실히 수렴하고, 항이 한꺼번에 유계이면 그 역도 성립한다는 것이다. 이차변동이 분산의 합인 경우의 (3)에 해당한다. 예시 '공평한 걸음은 모든 높이를 넘는다'의 결론은 출처 2장 Proposition 7.10(p.52–53)과 같다. 출처는 0–1 법칙으로 증명한다. 한 걸음의 크기가 1 이어서 수렴할 수 없다는 논증은 Example 4.5(p.110)에도 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---
:::statement
확률공간과 거의 확실히는 [[probability-space|확률공간과 확률변수]]의 것이고, 여과, 마팅게일, 하방 마팅게일은 [[filtration-and-martingale|여과와 마팅게일]]의 것이다. $\mathcal{G}$-판은 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이고, 예측가능한 이차변동 $\langle M \rangle_n$은 [[doob-decomposition|두브 분해와 예측가능한 이차변동]]의 것이며, $\mathcal{L}^2(P)$는 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의, 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $(\mathcal{F}_n)_{n \ge 0}$은 $\mathcal{F}$의 여과이고, $n$은 $0$ 이상인 정수, $k$는 자연수이며 $K$는 $0$ 이상인 실수이다. "수렴한다"는 실수로 수렴한다는 뜻이다.

다음이 성립한다.

1. (한 걸음의 크기가 유계일 때)
   - (i) $(M_n)$이 하방 마팅게일이고 모든 점과 모든 $n$에서 $M_{n+1} - M_n \le K$라 하자. 거의 확실히, 실수열 $(M_n(\omega))$가 위로 유계이면 수렴한다.
   - (ii) $(M_n)$이 마팅게일이고 모든 점과 모든 $n$에서 $|M_{n+1} - M_n| \le K$라 하자. 거의 확실히, $(M_n(\omega))$는 수렴하거나, 위로도 유계가 아니고 아래로도 유계가 아니다.
2. (조건부 보렐–칸텔리) 모든 $k \ge 1$에서 $A_k \in \mathcal{F}_k$이고 $p_k$가 $\chi_{A_k}$의 $\mathcal{F}_{k-1}$-판인 확률변수의 열 $(p_k)_{k \ge 1}$이 주어졌다고 하자. 거의 확실히 모든 $k$에서 $0 \le p_k \le 1$이고 다음 두 문장의 참과 거짓이 같다.
   - (a) $\omega \in A_k$인 $k$가 끝없이 많다.
   - (b) $n$번째 항이 $\sum_{k=1}^{n} p_k(\omega)$인 수열은 위로 유계가 아니다.
3. (이차변동과 수렴) $(M_n)$이 마팅게일이고 모든 $M_n \in \mathcal{L}^2(P)$이며, 모든 $k$에서 $V_k$가 $(M_k - M_{k-1})^2$의 $\mathcal{F}_{k-1}$-판인 열 $(V_k)_{k \ge 1}$이 주어졌다고 하자. $\langle M \rangle_n = \sum_{k=1}^{n} V_k$이다.
   - (i) 거의 확실히, $(\langle M \rangle_n(\omega))$가 위로 유계이면 $(M_n(\omega))$는 수렴한다.
   - (ii) 모든 점과 모든 $n$에서 $|M_{n+1} - M_n| \le K$이면, 거의 확실히, $(M_n(\omega))$가 수렴하는 것은 정확히 $(\langle M \rangle_n(\omega))$가 위로 유계일 때이다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space with a filtration $(\mathcal{F}_n)_{n \ge 0}$ and let $K \ge 0$ be real. "Converges" means converges to a real number.

1. (i) Let $(M_n)$ be a submartingale with $M_{n+1} - M_n \le K$ everywhere for all $n$. Almost surely, if $(M_n(\omega))$ is bounded above, it converges. (ii) Let $(M_n)$ be a martingale with $|M_{n+1} - M_n| \le K$ everywhere for all $n$. Almost surely, $(M_n(\omega))$ either converges or is unbounded both above and below.
2. (Conditional Borel–Cantelli) Let $A_k \in \mathcal{F}_k$ for $k \ge 1$, and let random variables $(p_k)_{k \ge 1}$ be given such that $p_k$ is an $\mathcal{F}_{k-1}$-version of $\chi_{A_k}$. Almost surely $0 \le p_k \le 1$ for all $k$, and the following two statements are both true or both false: (a) $\omega \in A_k$ for infinitely many $k$; (b) the sequence of partial sums $\sum_{k=1}^{n} p_k(\omega)$ is unbounded above.
3. Let $(M_n)$ be a martingale with all $M_n \in \mathcal{L}^2(P)$, let $(V_k)_{k \ge 1}$ be given such that $V_k$ is an $\mathcal{F}_{k-1}$-version of $(M_k - M_{k-1})^2$, and put $\langle M \rangle_n = \sum_{k=1}^{n} V_k$. (i) Almost surely, if $(\langle M \rangle_n(\omega))$ is bounded above, then $(M_n(\omega))$ converges. (ii) If $|M_{n+1} - M_n| \le K$ everywhere for all $n$, then almost surely $(M_n(\omega))$ converges exactly when $(\langle M \rangle_n(\omega))$ is bounded above.
:::

## 직관

공평한 내기를 끝없이 하는데 한 판에 오가는 돈이 정해진 크기를 넘지 않는다고 합시다. 재산의 길은 거의 확실히 둘 가운데 하나입니다. 어느 값으로 잦아들거나, 아무리 큰 이익도 아무리 큰 손해도 언젠가 겪습니다. 한쪽으로만 떠내려가는 길은 없습니다. 어떤 높이를 처음 넘을 때 그만두기로 하면 재산이 위로 막힌 공평한 내기가 되고, 그런 내기의 재산은 거의 확실히 수렴합니다. 그 높이를 넘은 적이 없는 길에서는 그만둔 일이 없으므로 본래의 재산이 수렴합니다.

(2)는 이 사실을 세는 문제에 쓴 것입니다. 사건이 일어난 횟수에서, 바로 전까지의 정보로 어림한 확률을 더한 것을 빼면 마팅게일이 됩니다. 두 합 가운데 하나만 유계라면 마팅게일이 한쪽으로만 떠내려가야 하므로 그런 일은 거의 확실히 없습니다. 사건 $A_k$가 바로 전까지의 정보와 독립이면 어림한 확률로 $P(A_k)$를 쓸 수 있고, 두 [[borel-cantelli-lemma|보렐–칸텔리 보조정리]]의 결론을 한꺼번에 얻습니다. 둘째 보조정리에 관해서는 [[second-borel-cantelli-lemma|쌍마다 독립인 사건열]]의 항목이 독립의 가정을 더 약하게 둡니다.

(3)의 이차변동은 마팅게일이 지금까지 흔들릴 만했던 양을 미리 본 정보로 잰 것입니다. 흔들릴 양의 합이 유한한 곳에서는 수렴합니다. [[almost-sure-martingale-convergence|마팅게일의 거의 확실한 수렴]]의 (4)는 그 합의 기댓값이 유한할 때의 결론이고, 여기서는 점마다 유한하기만 하면 됩니다.

## 증명

:::idea
원하는 점만 모은 사건 위에서는 바로 정리를 쓸 수 없다. 그 대신 값이 $L$을 처음 넘는 시각에 멈춘다. 멈춘 과정은 한 걸음의 크기만큼만 $L$을 넘으므로 위로 막혀 있고, 따라서 수렴한다. 한 번도 넘지 않은 점에서는 멈춘 과정이 본래의 과정이다. $L = 1, 2, 3, \dots$에 대하여 모으면 된다.
:::

:::hint
(2)에서 $M_n = \sum_{k=1}^{n} (\chi_{A_k} - p_k)$로 두고, 이것이 수렴할 때와 위아래로 유계가 아닐 때를 나누어 보라.
:::

:::hint
(3)의 (i)에서는 $\langle M \rangle_{n+1}$이 $L$을 처음 넘는 $n$에서 멈추라. $\langle M \rangle_{n+1}$은 시각 $n$에 이미 알 수 있다.
:::

:::proof
**(1)** (i) 자연수 $L$에 대하여 $M_n(\omega) > L$인 가장 작은 $n$(없으면 $\infty$)을 $\tau_L(\omega)$라 하자. [[stopping-time-sigma-algebra|멈춤 시각과 그 σ-대수]]의 (1)에 의해 $\tau_L$은 멈춤 시각이고, [[optional-sampling-theorem|임의 표본 정리]]의 (1)에 의해 $N_n = M_{\min\{\tau_L, n\}}$은 하방 마팅게일이다. $\tau_L(\omega) > n$이면 $N_n(\omega) \le L$이고, $1 \le \tau_L(\omega) \le n$이면 바로 앞의 값이 $L$ 이하이므로 $N_n(\omega) \le L + K$이며, $\tau_L(\omega) = 0$이면 $N_n(\omega) = M_0(\omega)$이다. 따라서 $N_n^+ \le L + K + |M_0|$이고 $(\mathbb{E}(N_n^+))$은 유계이다. [[almost-sure-martingale-convergence|마팅게일의 거의 확실한 수렴]]의 (2)에 의해 $(N_n)$은 거의 확실히 수렴한다. 곧 확률이 $1$인 사건 $\Omega_L$이 있어 그 위에서 $(N_n)$이 수렴한다.

$\omega$가 모든 $\Omega_L$에 들고 $(M_n(\omega))$가 위로 유계라 하자. 상계가 되는 자연수 $L$을 잡으면 $\tau_L(\omega) = \infty$이므로 모든 $n$에서 $M_n(\omega) = N_n(\omega)$이고, 이 열은 수렴한다.

(ii) $(M_n)$과 $(-M_n)$은 둘 다 (i)의 가정을 만족한다. 거의 확실히, $(M_n(\omega))$가 위로 유계이거나 아래로 유계이면 수렴한다.

**(2)** [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (2)에 의해 $k$마다 거의 확실히 $0 \le p_k \le 1$이다. $p_k' = \min\{\max\{p_k, 0\}, 1\}$은 $\mathcal{F}_{k-1}$-가측이고 거의 확실히 $p_k$와 같으므로 $\chi_{A_k}$의 $\mathcal{F}_{k-1}$-판이다. 거의 확실히 모든 $k$에서 $p_k' = p_k$이므로 처음부터 모든 점에서 $0 \le p_k \le 1$이라 해도 된다. $M_0 = 0$,
$$
M_n = \sum_{k=1}^{n} (\chi_{A_k} - p_k)
$$
로 두자. $(M_n)$은 적응된 열이고, $A \in \mathcal{F}_{n-1}$이면 $\mathbb{E}(M_n - M_{n-1}; A) = \mathbb{E}(\chi_{A_n}; A) - \mathbb{E}(p_n; A) = 0$이므로 마팅게일이다. 모든 점에서 $|M_n - M_{n-1}| \le 1$이므로 (1)의 (ii)를 쓸 수 있다.

$(M_n(\omega))$가 수렴하면 두 합 $\sum_{k=1}^{n} \chi_{A_k}(\omega)$와 $\sum_{k=1}^{n} p_k(\omega)$의 차가 유계이므로, 하나가 위로 유계가 아니면 다른 하나도 그렇다. $(M_n(\omega))$가 위로도 아래로도 유계가 아니면, $M_n \le \sum_{k=1}^{n} \chi_{A_k}$이고 $-M_n \le \sum_{k=1}^{n} p_k$이므로 두 합이 모두 위로 유계가 아니다. 첫째 합이 위로 유계가 아닌 것은 $\omega \in A_k$인 $k$가 끝없이 많다는 것과 같다.

**(3)** (2)에서와 같이 $V_k$를 $\max\{V_k, 0\}$으로 바꾸어도 되므로 모든 점에서 $V_k \ge 0$이라 하자. 멈춤 시각 $\tau$에 대하여 $H_k = \chi_{\{\tau \ge k\}}$로 두면 $(H_k)$는 예측가능한 열이고, 멈춤 시각과 그 σ-대수의 (3)에 의해
$$
\begin{aligned}
M_{\min\{\tau, n\}} - M_0 &= (H \cdot M)_n, \\
\sum_{k=1}^{n} H_k^2V_k &= \langle M \rangle_{\min\{\tau, n\}}
\end{aligned}
$$
이다. 여기서 $(H \cdot M)_n$은 [[martingale-transform|마팅게일 변환]]의 것이다. 두브 분해와 예측가능한 이차변동의 (5)에 의해

$$
\begin{aligned}
&\mathbb{E}\bigl((M_{\min\{\tau, n\}} - M_0)^2\bigr) \\
&\quad = \mathbb{E}\bigl(\langle M \rangle_{\min\{\tau, n\}}\bigr)
\end{aligned}
$$

이고, 마팅게일 변환의 (2)에 의해 $(M_{\min\{\tau, n\}} - M_0)_{n \ge 0}$은 마팅게일이다. 이 등식을 (★)이라 하자.

(i) 자연수 $L$에 대하여 $\langle M \rangle_{n+1}(\omega) > L$인 가장 작은 $n \ge 0$(없으면 $\infty$)을 $\tau_L(\omega)$라 하자. $\langle M \rangle_{n+1}$은 $\mathcal{F}_n$-가측이므로 멈춤 시각과 그 σ-대수의 (1)에 의해 $\tau_L$은 멈춤 시각이다. $m = \min\{\tau_L(\omega), n\}$이라 하면 $\langle M \rangle_m(\omega) \le L$이다. $m = 0$이면 $0$이고, $m \ge 1$이면 $m - 1 < \tau_L(\omega)$이기 때문이다. (★)에 의해 마팅게일 $(M_{\min\{\tau_L, n\}} - M_0)$의 제곱의 기댓값은 $L$ 이하이므로, 마팅게일의 거의 확실한 수렴의 (4)에 의해 거의 확실히 수렴한다. 거의 확실히 이것이 모든 자연수 $L$에서 성립한다. 그런 $\omega$에서 $(\langle M \rangle_n(\omega))$가 위로 유계이면, 상계가 되는 자연수 $L$에서 $\tau_L(\omega) = \infty$이므로 $(M_n(\omega) - M_0(\omega))$는 수렴한다.

(ii) (i)에 의해 한쪽만 보이면 된다. 자연수 $L$에 대하여 $|M_n(\omega) - M_0(\omega)| > L$인 가장 작은 $n$(없으면 $\infty$)을 $\tau_L(\omega)$라 하자. 이것은 멈춤 시각이고, (1)에서와 같이 모든 점에서 $|M_{\min\{\tau_L, n\}} - M_0| \le L + K$이다. (★)에 의해 $\mathbb{E}(\langle M \rangle_{\min\{\tau_L, n\}}) \le (L + K)^2$이다. 이 확률변수들은 $n$과 함께 줄지 않으므로 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 $[0, \infty]$에서의 극한의 기댓값도 $(L + K)^2$ 이하이고, [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (2)에 의해 그 극한은 거의 확실히 유한하다. 거의 확실히 이것이 모든 자연수 $L$에서 성립한다. 그런 $\omega$에서 $(M_n(\omega))$가 수렴하면 $|M_n(\omega) - M_0(\omega)|$는 유계이므로 어떤 자연수 $L$에서 $\tau_L(\omega) = \infty$이고, $(\langle M \rangle_n(\omega))$는 위로 유계이다.
:::

## 예시와 반례

:::example[공평한 걸음은 모든 높이를 넘는다]
$X_k$가 $\mathcal{F}_k$-가측이고 $\sigma(X_k)$와 $\mathcal{F}_{k-1}$이 독립이며, 값이 $1$이나 $-1$이고 그 확률이 $1/2$씩이라 합시다. $S_n = X_1 + \dots + X_n$은 증분의 크기가 $1$인 마팅게일이고 어느 점에서도 수렴하지 않습니다. (1)의 (ii)에 의해 거의 확실히 위로도 아래로도 유계가 아닙니다. 한 걸음이 $1$이므로 모든 정수를 끝없이 여러 번 지납니다.
:::

:::counterexample[한 걸음의 크기가 유계가 아니어서 아래로만 가는 마팅게일]
$n \ge 1$에서 $q_n = 1/(n + 1)^2$이라 하고, $\Omega = \mathbb{N} \cup \{\infty\}$에
$$
\begin{aligned}
&P(\{n\}) = q_n\prod_{i=1}^{n-1} (1 - q_i), \\
&P(\{\infty\}) = \frac{1}{2}
\end{aligned}
$$
로 확률을 줍시다. $\prod_{i=1}^{n} (1 - q_i) = (n + 2)/(2n + 2)$이므로 모두 더하면 $1$입니다. $\mathcal{F}_n$은 $\{1\}, \dots, \{n\}$이 생성한 σ-대수입니다. $M_0 = 0$에서 시작하여, 걸음 $k$에서 점 $k$는 $(1 - q_k)/q_k$만큼 오르고 그 뒤로 움직이지 않으며, 점 $k$보다 뒤의 점과 점 $\infty$는 $1$만큼 내려갑니다. 걸음 $k$ 전까지 남아 있던 점들 가운데 점 $k$가 차지하는 비율이 $q_k$이므로 이 걸음의 평균은 $q_k \cdot (1 - q_k)/q_k - (1 - q_k) = 0$이고, $(M_n)$은 마팅게일입니다. 점 $\infty$에서는 $M_n = -n$입니다. 확률 $1/2$로 위로 유계이면서 수렴하지 않습니다.
:::

:::example[앞선 결과에 따라 확률이 바뀌는 사건]
항아리에 흰 공과 검은 공이 하나씩 있고, 한 번 뽑을 때마다 뽑은 공을 도로 넣으면서 같은 색의 공을 하나 더 넣는다고 합시다. $A_k$가 $k$번째에 흰 공을 뽑는 사건이고 $p_k$가 그 직전의 흰 공의 비율이면 $p_k \ge 1/(k + 1)$입니다. 부분합이 유계가 아니므로 (2)에 의해 거의 확실히 흰 공을 끝없이 많이 뽑습니다. 이 사건들은 독립이 아닙니다.
:::

## 확인 질문

:::check[첫 반례의 수를 바꾸어, (3)의 (ii)에서 증분이 유계라는 가정을 빼면 거짓이 되는 예를 만들 수 있는가?]
그렇습니다. $q_n = 1/(n + 1)^4$으로 바꾸고, 걸음 $k$에서 남은 점들은 $\varepsilon_k = 1/(k + 1)^2$만큼 내려가고 점 $k$는 $\varepsilon_k(1 - q_k)/q_k$만큼 오르게 합니다. $\sum_{k=1}^{\infty} \varepsilon_k < \infty$이므로 모든 점에서 수렴합니다. 그런데 점 $\infty$에서 $V_k = \varepsilon_k^2(1 - q_k)/q_k = 1 - q_k$이므로 이차변동은 유계가 아닙니다. $P(\{\infty\}) > 0$입니다.
:::

:::check[(2)에서 $A_k$가 모두 $\mathcal{F}_0$의 원소이면 무엇을 말하는가?]
$\chi_{A_k}$ 자신이 $\mathcal{F}_{k-1}$-판이므로 거의 확실히 $p_k = \chi_{A_k}$이고, (a)와 (b)는 같은 말입니다. 미리 다 아는 사건에서는 어림할 것이 없습니다.
:::
