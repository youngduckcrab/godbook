---
title: 임의 표본 정리
title_en: "Optional Sampling Theorem"
aliases: ["두브의 임의 표본 정리", "멈춤 시각에서의 마팅게일", "하방 마팅게일의 최댓값 부등식", "optional sampling theorem", "Doob optional sampling", "maximal inequality for submartingales"]
kind: theorem
field: probability
msc: ["60G40", "60G42", "60E15"]
level: grad
summary: "마팅게일을 멈춤 시각에서 읽어도 공평함이 지켜지는 조건을 다룬다. 멈춘 과정이 마팅게일이라는 것, 유계인 두 멈춤 시각에서의 값의 비교와 그 역, 0 이상인 상방 마팅게일의 비교를 증명하고, 거기서 하방 마팅게일의 최댓값에 대한 부등식과 멈춘 값의 기댓값이 처음 값과 같을 충분조건을 얻는다."
requires: [filtration-and-martingale, martingale-transform, stopping-time-sigma-algebra, probability-space, conditional-expectation-given-a-sigma-algebra, lp-seminorm-on-a-probability-space, extended-nonnegative-reals, integrable-function-for-a-measure, linearity-of-the-measure-integral, monotone-convergence-theorem-for-integrals, dominated-convergence-theorem-for-integrals, termwise-integration-of-nonnegative-series, finite-sum-of-reals]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 1절 Theorem 1.12 (p.98), Theorem 1.20 (p.100), Proposition 1.22 (pp.100–101); 2절 Theorem 2.6 (p.102), Proposition 2.9 (p.103), Theorem 2.10 (pp.103–104), Corollary 2.11, Exercise 2.12 (p.104); 3절 Proposition 3.1 (p.105), Proposition 3.3, Theorem 3.4 (p.106); 4절 Example 4.5 (p.110), 7절 Example 7.3 (p.116), Theorem 7.4 (pp.116–118)"
    checked: original
    note: "Theorem 2.10 은 시각 j 에 먼저 멈춘 조각마다 멈춘 과정의 부등식을 써서 증명한다. 이 항목의 (2)는 판돈이 지시함수인 변환 하나로 증명한다. Proposition 3.1 의 증명(p.105)에는 T 가 X_n 이 λ 이하인 첫 시각으로 적혀 있는데, 이어지는 부등식 E[X_T 1_A] ≥ λP[A] 에 맞으려면 λ 이상인 첫 시각이어야 한다. (4)는 출처 Theorem 7.4 의 (i)에 해당하고, 기댓값이 유한한 멈춤 시각과 유계인 증분의 경우는 Exercise 2.12 의 (iii)에 있다. 예시 '양 끝에서 멈추는 걸음'은 출처 Example 7.3(p.116)과 같은 대상이고, 반례 '언젠가 반드시 멈추지만 평균이 달라지는 경우'는 출처 Example 4.5(p.110)와 같은 발상이다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/Martingale/OptionalSampling.lean:83, 134, 187; OptionalStopping.lean:41, 66, 142"
    checked: original
    note: "라이브러리의 최대 부등식(142행)은 0 이상인 하방 마팅게일에 대한 것이다. 이 항목의 (5)의 (i)은 부호를 가정하지 않는다. 역은 라이브러리가 두 멈춤 시각의 기댓값의 부등식에서 하방 마팅게일을 얻는 꼴(66행)이고, 이 항목의 (3)은 기댓값의 등식에서 마팅게일을 얻는 꼴이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.4절 Theorem 2.4.3 (p.31), Theorem 2.4.5, Example 2.4.6 (p.32–33), Example 2.4.7 (p.33); 6.7절 Theorem 6.7.4 (p.94–95)"
    checked: original
    note: "멈춘 과정(Theorem 2.4.3)과 선택적 멈춤(Theorem 2.4.5)은 진술하고 증명하지 않는다. 예시 '양 끝에서 멈추는 걸음'은 출처 Example 2.4.6 과 같은 대상이고, 반례 '언젠가 반드시 멈추지만 평균이 달라지는 경우'의 열은 출처 Example 2.4.7(p.33)과 같은 꼴이다. Theorem 6.7.4 는 (5)의 (ii)에서 p = 2 인 경우이고, 처음 ε 이상이 되는 시각으로 나누어 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---
:::statement
확률공간, 사건, 기댓값 $\mathbb{E}(X; A)$는 [[probability-space|확률공간과 확률변수]]의 것이고, 여과, 적응된 열, 마팅게일, 하방 마팅게일, 상방 마팅게일은 [[filtration-and-martingale|여과와 마팅게일]]의 것이다. 멈춤 시각 $\tau$, $\mathcal{F}_\tau$, $\tau = \infty$인 점에서 $0$인 멈춘 값 $M_\tau$, 멈춘 과정은 [[stopping-time-sigma-algebra|멈춤 시각과 그 σ-대수]]의 것이다. $\mathcal{G}$-판은 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이고, $\mathcal{L}^p(P)$는 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 것이며, $[0, \infty]$의 상한은 [[extended-nonnegative-reals|0 이상인 확장된 실수]]의, 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $(\mathcal{F}_n)_{n \ge 0}$은 $\mathcal{F}$의 여과이고, $k$, $n$, $N$은 $0$ 이상인 정수이며, $\rho$, $\tau$는 멈춤 시각이다. 실수 $z$에 대하여 $z^+ = \max\{z, 0\}$이다.

다음이 성립한다.

1. (멈춘 과정) $(M_n)$이 마팅게일이면 $(M_{\min\{\tau, n\}})$도 마팅게일이다. 하방 마팅게일이면 멈춘 과정도 하방 마팅게일이고 모든 $n$에서 $\mathbb{E}(M_0) \le \mathbb{E}(M_{\min\{\tau, n\}}) \le \mathbb{E}(M_n)$이다. 상방 마팅게일이면 멈춘 과정도 상방 마팅게일이고 두 부등호의 방향이 바뀐다.
2. (유계인 멈춤 시각) 모든 점에서 $\rho \le \tau \le N$이라 하자. $(M_n)$이 적분가능한 확률변수의 열이면 $M_\rho$와 $M_\tau$는 적분가능하다.
   - (i) $(M_n)$이 마팅게일이면 $M_\rho$는 $M_\tau$의 $\mathcal{F}_\rho$-판이다. 특히 $M_\tau$는 $M_N$의 $\mathcal{F}_\tau$-판이고 $\mathbb{E}(M_\tau) = \mathbb{E}(M_0)$이다.
   - (ii) $(M_n)$이 하방 마팅게일이면 모든 $A \in \mathcal{F}_\rho$에서 $\mathbb{E}(M_\rho; A) \le \mathbb{E}(M_\tau; A)$이다. 상방 마팅게일이면 부등호의 방향이 바뀐다.
3. (거꾸로) $(M_n)$이 적분가능한 확률변수로 된 적응된 열이고, 모든 $n$과, 값이 모두 $\{n, n + 1\}$에 드는 모든 멈춤 시각 $\tau$에서 $\mathbb{E}(M_\tau) = \mathbb{E}(M_0)$이면 $(M_n)$은 마팅게일이다.
4. ($0$ 이상인 상방 마팅게일) $(M_n)$이 상방 마팅게일이고 모든 $M_n \ge 0$이며 모든 점에서 $\rho \le \tau$라 하자. $M_\rho$와 $M_\tau$는 적분가능하고, 모든 $A \in \mathcal{F}_\rho$에서
   $$
   \mathbb{E}(M_\tau; A) \le \mathbb{E}(M_\rho; A)
   $$
   이다. 특히 $\mathbb{E}(M_\tau) \le \mathbb{E}(M_0)$이다.
5. (최댓값의 부등식) $\lambda$가 실수라 하자.
   - (i) $(M_n)$이 하방 마팅게일이고 $A = \{\max_{0 \le k \le n} M_k \ge \lambda\}$이면
     $$
     \begin{aligned}
     \lambda\,P(A) &\le \mathbb{E}(M_n; A) \\
     &\le \mathbb{E}(M_n^+)
     \end{aligned}
     $$
     이다.
   - (ii) $(M_n)$이 마팅게일이고 $p \ge 1$, $\lambda > 0$이며 모든 $M_n \in \mathcal{L}^p(P)$이면
     $$
     \begin{aligned}
     &\lambda^p\,P\Bigl(\max_{0 \le k \le n} |M_k| \ge \lambda\Bigr) \\
     &\quad \le \mathbb{E}(|M_n|^p)
     \end{aligned}
     $$
     이다.
   - (iii) $(M_n)$이 상방 마팅게일이고 모든 $M_n \ge 0$이며 $\lambda > 0$이면
     $$
     \lambda\,P\Bigl(\sup_{n \ge 0} M_n \ge \lambda\Bigr) \le \mathbb{E}(M_0)
     $$
     이다. 상한은 $[0, \infty]$에서 잡는다.
6. (유계가 아닌 멈춤 시각) $(M_n)$이 마팅게일이라 하자. 거의 확실히 $\tau < \infty$이고, 적분가능한 확률변수 $W$가 있어 모든 $n$에서 거의 확실히 $|M_{\min\{\tau, n\}}| \le W$이면, $M_\tau$는 적분가능하고 $\mathbb{E}(M_\tau) = \mathbb{E}(M_0)$이다. 특히 $\sum_{n=0}^{\infty} P(\tau > n) < \infty$이고 실수 $K$가 있어 모든 점과 모든 $n$에서 $|M_{n+1} - M_n| \le K$이면 그렇다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space with a filtration $(\mathcal{F}_n)_{n \ge 0}$; $k, n, N$ are nonnegative integers, $\rho, \tau$ are stopping times, $z^+ = \max\{z, 0\}$, and $M_\tau = 0$ where $\tau = \infty$.

1. If $(M_n)$ is a martingale, so is $(M_{\min\{\tau, n\}})$. If $(M_n)$ is a submartingale, so is the stopped process, and $\mathbb{E}(M_0) \le \mathbb{E}(M_{\min\{\tau, n\}}) \le \mathbb{E}(M_n)$ for all $n$. If $(M_n)$ is a supermartingale, so is the stopped process, and both inequalities are reversed.
2. Let $\rho \le \tau \le N$ everywhere. If every $M_n$ is integrable, then $M_\rho$ and $M_\tau$ are integrable. (i) If $(M_n)$ is a martingale, then $M_\rho$ is an $\mathcal{F}_\rho$-version of $M_\tau$; in particular $M_\tau$ is an $\mathcal{F}_\tau$-version of $M_N$ and $\mathbb{E}(M_\tau) = \mathbb{E}(M_0)$. (ii) If $(M_n)$ is a submartingale, then $\mathbb{E}(M_\rho; A) \le \mathbb{E}(M_\tau; A)$ for all $A \in \mathcal{F}_\rho$; for a supermartingale the inequality is reversed.
3. Let $(M_n)$ be an adapted sequence of integrable random variables such that, for every $n$, $\mathbb{E}(M_\tau) = \mathbb{E}(M_0)$ for each stopping time $\tau$ with all values in $\{n, n + 1\}$. Then $(M_n)$ is a martingale.
4. Let $(M_n)$ be a supermartingale with every $M_n \ge 0$ and let $\rho \le \tau$ everywhere. Then $M_\rho$ and $M_\tau$ are integrable and $\mathbb{E}(M_\tau; A) \le \mathbb{E}(M_\rho; A)$ for all $A \in \mathcal{F}_\rho$. In particular $\mathbb{E}(M_\tau) \le \mathbb{E}(M_0)$.
5. Let $\lambda$ be real. (i) If $(M_n)$ is a submartingale and $A = \{\max_{0 \le k \le n} M_k \ge \lambda\}$, then $\lambda P(A) \le \mathbb{E}(M_n; A) \le \mathbb{E}(M_n^+)$. (ii) If $(M_n)$ is a martingale, $p \ge 1$, $\lambda > 0$ and every $M_n \in \mathcal{L}^p(P)$, then $\lambda^p P(\max_{0 \le k \le n} |M_k| \ge \lambda) \le \mathbb{E}(|M_n|^p)$. (iii) If $(M_n)$ is a supermartingale with every $M_n \ge 0$ and $\lambda > 0$, then $\lambda P(\sup_{n \ge 0} M_n \ge \lambda) \le \mathbb{E}(M_0)$, the supremum being taken in $[0, \infty]$.
6. Let $(M_n)$ be a martingale. If $\tau < \infty$ almost surely and there is an integrable $W$ with $|M_{\min\{\tau, n\}}| \le W$ almost surely for every $n$, then $M_\tau$ is integrable and $\mathbb{E}(M_\tau) = \mathbb{E}(M_0)$. In particular this holds if $\sum_{n=0}^{\infty} P(\tau > n) < \infty$ and there is a real $K$ with $|M_{n+1} - M_n| \le K$ everywhere for all $n$.
:::

## 직관

공평한 내기에서 그만둘 때를 잘 고르면 이득을 볼 수 있을까요? (2)는 정해진 시각 $N$ 안에 반드시 그만두어야 한다면 그럴 수 없다고 답합니다. 그만두는 규칙은 판돈을 $1$로 걸다가 어느 순간부터 $0$으로 거는 작전과 같고, 판돈을 바꾸는 것으로는 공평함이 깨지지 않기 때문입니다.

시각 $\rho$에서 표본을 하나 보고 시각 $\tau$에서 또 하나 본다고 합시다. (2)의 (i)은 먼저 본 값이 나중에 볼 값의 어림이라는 말입니다. 정해진 시각 $m \le n$에서 본 두 값의 관계가 경우마다 달라지는 시각에서도 그대로 성립합니다.

기다릴 수 있는 시간에 끝이 없으면 사정이 달라집니다. 질 때마다 판돈을 두 배로 올리는 작전은 언젠가 $1$을 따고 끝나지만, 그때까지 잃은 돈이 얼마든지 클 수 있습니다. (6)은 그 중간의 값들이 적분가능한 함수 하나로 눌려 있으면 문제가 없다는 말입니다. (4)는 한쪽만 눌려 있을 때, 곧 가진 돈이 음수가 될 수 없을 때 남는 부등식입니다.

(5)의 (i)은 마르코프 부등식과 모양이 비슷합니다. 마지막 값 하나가 아니라 지나온 값 가운데 가장 큰 것을 막는데도, 오른쪽에는 마지막 값만 나옵니다. 처음으로 $\lambda$에 이른 시각에 멈추면 그 뒤로는 평균이 줄지 않으므로, $\lambda$에 이른 경우만 모아 본 마지막 값의 평균은 $\lambda$보다 작지 않습니다. 유한한 시각의 이산 확률공간에서 본 [[doob-maximal-inequality|두브의 최대 부등식]]이 같은 생각입니다.

## 증명

:::idea
멈추는 일을 판돈이 $0$이나 $1$인 변환으로 적는다. $\rho$와 $\tau$ 사이에서만, 사건 $A$가 일어났을 때만 $1$을 걸면 마지막에 남는 것이 $A$ 위의 $M_\tau - M_\rho$이다. 유계가 아닌 경우는 시각 $n$에서 잘라 (2)를 쓰고 $n$을 키운다.
:::

:::hint
(4)에서는 $A$ 대신 $A \cap \{\rho \le n\}$을 쓰라. 이 사건은 $\mathcal{F}_{\min\{\rho, n\}}$에 든다.
:::

:::hint
(5)의 (i)에서는 $M_k \ge \lambda$인 첫 시각과 $n$ 가운데 작은 것을 $\rho$로 두고 $\rho \le n$에 (2)를 쓰라.
:::

:::proof
변환 $((H \cdot M)_n)$과 그 성질은 [[martingale-transform|마팅게일 변환]]의 것이다.

**(1)** $H_k = \chi_{\{\tau \ge k\}}$($k \ge 1$)로 두자. 멈춤 시각과 그 σ-대수의 (1)에 의해 $(H_k)$는 예측가능하고, 그 항목의 (3)에 의해 $M_{\min\{\tau, n\}} = M_0 + (H \cdot M)_n$이다. $0 \le H_k \le 1$이므로 마팅게일 변환의 (2)에 의해 $((H \cdot M)_n)$은 $(M_n)$과 같은 종류이다. 모든 항이 $M_0$인 열은 마팅게일이므로 여과와 마팅게일의 (1)의 (v)에 의해 그 합도 같은 종류이다(상방 마팅게일이면 $-M_n$에 쓴다). 하방 마팅게일일 때 첫 부등식은 멈춘 과정의 기댓값이 줄지 않는다는 것이다. $H_k' = 1 - H_k$도 $0$ 이상이고 유계이며 예측가능하므로 $M_n - M_{\min\{\tau, n\}} = (H' \cdot M)_n$의 기댓값은 $0$ 이상이고, 이것이 둘째 부등식이다. 상방 마팅게일이면 $(-M_n)$에 쓴다.

**(2)** $|M_\tau| \le |M_0| + \dots + |M_N|$이므로 [[linearity-of-the-measure-integral|적분의 선형성과 단조성]]의 (3)과 [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (3)에 의해 $M_\tau$는 적분가능하고, $M_\rho$도 그렇다. $A \in \mathcal{F}_\rho$라 하고 $k \ge 1$마다
$$
\begin{aligned}
B_k &= A \cap \{\rho < k \le \tau\} \\
&= (A \cap \{\rho \le k - 1\}) \\
&\quad \cap \{\tau \ge k\}
\end{aligned}
$$
로 두자. 멈춤 시각과 그 σ-대수의 (2)의 (i)과 (1)의 (i)에 의해 $B_k \in \mathcal{F}_{k-1}$이다. $H_k = \chi_{B_k}$로 두면 $(H_k)$는 예측가능하고, $A$의 점에서 $(H \cdot M)_N$은 $\rho < k \le \tau$인 $k$에서 $M_k - M_{k-1}$을 더한 것이므로
$$
(H \cdot M)_N = (M_\tau - M_\rho)\chi_A
$$
이다. 마팅게일 변환의 (2)에 의해 그 기댓값은 $(M_n)$이 마팅게일이면 $0$, 하방 마팅게일이면 $0$ 이상, 상방 마팅게일이면 $0$ 이하이다. 그래서 (ii)가 성립한다. 마팅게일이면 모든 $A \in \mathcal{F}_\rho$에서 $\mathbb{E}(M_\rho; A) = \mathbb{E}(M_\tau; A)$이고 $M_\rho$는 멈춤 시각과 그 σ-대수의 (3)에 의해 $\mathcal{F}_\rho$-가측이므로 (i)의 첫 문장이 성립한다. 둘째 문장은 $\tau \le N$과 $0 \le \tau$에 첫 문장을 쓴 것이다.

**(3)** $n$과 $A \in \mathcal{F}_n$을 잡고 $\tau$를 $A$에서 $n$, $\Omega - A$에서 $n + 1$로 두자. $\{\tau = n\} = A$이고 $\{\tau = n + 1\} = \Omega - A \in \mathcal{F}_{n+1}$이므로 $\tau$는 멈춤 시각이다. 값이 $n + 1$인 상수함수에도 가정을 쓰면
$$
\begin{aligned}
&\mathbb{E}(M_n; A) + \mathbb{E}(M_{n+1}; \Omega - A) \\
&\quad = \mathbb{E}(M_0) = \mathbb{E}(M_{n+1})
\end{aligned}
$$
이고, 정리하면 $\mathbb{E}(M_n; A) = \mathbb{E}(M_{n+1}; A)$이다.

**(4)** $A \in \mathcal{F}_\rho$라 하고 $A_n = A \cap \{\rho \le n\}$으로 두자. 멈춤 시각과 그 σ-대수의 (2)의 (ii)를 $\rho$와 상수 $n$에 쓰면 $A_n \in \mathcal{F}_{\min\{\rho, n\}}$이다. $\min\{\rho, n\} \le \min\{\tau, n\} \le n$이므로 (2)의 (ii)에 의해
$$
\begin{aligned}
&\mathbb{E}(M_\tau; A \cap \{\tau \le n\}) \\
&\quad \le \mathbb{E}(M_{\min\{\tau, n\}}; A_n) \\
&\quad \le \mathbb{E}(M_{\min\{\rho, n\}}; A_n) \\
&\quad = \mathbb{E}(M_\rho; A \cap \{\rho \le n\})
\end{aligned}
$$
이다. 첫 부등식은 $\{\tau \le n\} \subseteq \{\rho \le n\}$이고 $M_{\min\{\tau, n\}} \ge 0$이라는 것에서 나온다. $\tau = \infty$나 $\rho = \infty$인 점에서는 $M_\tau$, $M_\rho$가 $0$이므로, $n$을 키우면 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 양 끝은 $[0, \infty]$에서 $\mathbb{E}(M_\tau; A)$와 $\mathbb{E}(M_\rho; A)$로 수렴하고 부등식이 남는다. $\rho = 0$, $A = \Omega$로 두면 $\mathbb{E}(M_\tau) \le \mathbb{E}(M_0) < \infty$이다. 이것은 모든 멈춤 시각에서 성립하므로 $M_\rho$와 $M_\tau$는 적분가능하다.

**(5)** (i) $M_k \ge \lambda$인 가장 작은 $k$(없으면 $\infty$)를 $\tau$라 하면 이것은 멈춤 시각이고 $A = \{\tau \le n\}$이다. $\rho = \min\{\tau, n\}$으로 두면 멈춤 시각과 그 σ-대수의 (2)의 (ii)에 의해 $A \in \mathcal{F}_\rho$이다. $A$에서 $M_\rho \ge \lambda$이므로 $\rho \le n$에 (2)의 (ii)를 써서
$$
\begin{aligned}
\lambda\,P(A) &\le \mathbb{E}(M_\rho; A) \\
&\le \mathbb{E}(M_n; A) \le \mathbb{E}(M_n^+)
\end{aligned}
$$
를 얻는다.

(ii) 여과와 마팅게일의 (2)에 의해 $(|M_n|^p)$은 하방 마팅게일이다. $|M_k| \ge \lambda$인 것은 $|M_k|^p \ge \lambda^p$인 것과 같으므로 (i)을 $\lambda^p$에 쓰면 된다.

(iii) $0 < \kappa < \lambda$라 하고 $M_n \ge \kappa$인 가장 작은 $n$(없으면 $\infty$)을 $\tau$라 하자. $\sup_n M_n \ge \lambda$이면 $\tau < \infty$이고, $\tau < \infty$이면 $M_\tau \ge \kappa$이다. (4)에 의해
$$
\begin{aligned}
&\kappa\,P\Bigl(\sup_{n \ge 0} M_n \ge \lambda\Bigr) \\
&\quad \le \mathbb{E}(M_\tau) \le \mathbb{E}(M_0)
\end{aligned}
$$
이고, $\kappa$는 $\lambda$에 얼마든지 가까이 잡을 수 있다.

**(6)** $\tau(\omega) < \infty$이면 $n \ge \tau(\omega)$인 모든 $n$에서 $M_{\min\{\tau, n\}}(\omega) = M_\tau(\omega)$이다. 따라서 $M_{\min\{\tau, n\}}$은 $M_\tau$로 거의 확실히 수렴하고, [[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]의 (2)에 의해 $M_\tau$는 적분가능하며 $\mathbb{E}(M_\tau)$는 $\mathbb{E}(M_{\min\{\tau, n\}})$의 극한이다. (1)에 의해 이 값들은 모두 $\mathbb{E}(M_0)$이다.

둘째 문장의 가정이 성립한다고 하자. 모든 $n$에서 $P(\tau = \infty) \le P(\tau > n)$이고 수렴하는 급수의 항은 $0$으로 수렴하므로 거의 확실히 $\tau < \infty$이다. $\tau < \infty$이면 $T = \tau$, $\tau = \infty$이면 $T = 0$이라 하자. $\tau(\omega) < \infty$이면 $T(\omega)$는 $\tau(\omega) > n$인 $n$의 개수, 곧 $\sum_{n=0}^{\infty} \chi_{\{\tau > n\}}(\omega)$이므로 [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (1)에 의해 $\mathbb{E}(T) \le \sum_{n=0}^{\infty} P(\tau > n) < \infty$이다. $\tau < \infty$인 점에서
$$
|M_{\min\{\tau, n\}}| \le |M_0| + K\,T
$$
이므로 $W = |M_0| + KT$로 두면 된다.
:::

## 예시와 반례

:::example[양 끝에서 멈추는 걸음]
$X_1, X_2, \dots$가 독립이고 확률 $1/2$씩으로 $1$과 $-1$이며 $M_n = X_1 + \dots + X_n$, $M_0 = 0$이라 하고, $M_n$이 $3$이나 $-2$가 되는 첫 시각을 $\tau$라 합시다. 다섯 번 잇달아 $1$이 나오면 그 안에 반드시 멈추므로 $P(\tau > 5j) \le (1 - 2^{-5})^j$이고, $\sum_n P(\tau > n)$은 수렴합니다. (6)에 의해 $\mathbb{E}(M_\tau) = 0$입니다. $3$에서 멈출 확률을 $q$라 하면 $3q - 2(1 - q) = 0$이므로 $q = 2/5$입니다.
:::

:::counterexample[언젠가 반드시 멈추지만 평균이 달라지는 경우]
$\Omega = \mathbb{N}$, $P(\{j\}) = 2^{-j}$이고 $M_n$을 $j > n$이면 $2^n$, $j \le n$이면 $0$인 함수라 합시다. 여과와 마팅게일의 예에서 본 마팅게일입니다. $M_n = 0$인 첫 시각은 $\tau(j) = j$이고 모든 점에서 유한합니다. 그러나 $M_\tau = 0$이므로 $\mathbb{E}(M_\tau) = 0 < 1 = \mathbb{E}(M_0)$입니다. $0$ 이상인 마팅게일이므로 (4)의 부등식은 성립하고, 등식이 깨집니다.
:::

:::counterexample[음수가 될 수 있는 상방 마팅게일에서 (4)가 깨지는 경우]
앞의 예의 $(M_n)$에 대해 $(-M_n)$도 마팅게일이므로 상방 마팅게일입니다. 같은 $\tau$에서 $\mathbb{E}(-M_\tau) = 0$이고 $\mathbb{E}(-M_0) = -1$이므로 $\mathbb{E}(-M_\tau) \le \mathbb{E}(-M_0)$이 아닙니다.
:::

## 확인 질문

:::check[(5)의 (i)에서 $n = 0$이면 무엇인가?]
$\lambda P(M_0 \ge \lambda) \le \mathbb{E}(M_0; M_0 \ge \lambda)$이고, $M_0 \ge \lambda$인 사건 위에서 적분을 견준 것입니다. 하방 마팅게일이라는 가정은 $n \ge 1$일 때 처음으로 쓰입니다.
:::

:::check[(5)의 (iii)에서 오른쪽에 $\mathbb{E}(M_n)$이 아니라 $\mathbb{E}(M_0)$이 나오는 까닭은?]
상방 마팅게일은 평균이 줄어들 수 있어 나중의 평균으로는 앞의 값을 막지 못합니다. 처음 값에서 시작해 $\lambda$에 이르는 경우가 많으면 그만큼 처음 평균이 커야 합니다. 그래서 시각에 끝이 없어도 부등식이 남습니다.
:::
