---
title: 멈춤 시각과 그 σ-대수
title_en: "Stopping Times and Their Sigma-Algebras"
aliases: ["여과에 대한 멈춤 시각", "멈춤 시각까지의 정보", "여과에 대한 멈춘 과정", "stopping time with respect to a filtration", "sigma-algebra of a stopping time", "stopped sigma-algebra", "stopped process"]
kind: definition
field: probability
msc: ["60G40", "60G42"]
level: grad
summary: "여과에 대한 멈춤 시각과 멈춤 시각까지의 정보를 담은 σ-대수를 정한다. 멈춤 시각의 연산, 두 멈춤 시각의 σ-대수의 비교, 적응된 열의 멈춘 값의 가측성을 증명하고, 시각마다 주어진 조건부 기댓값의 판을 이어 붙여 멈춤 시각의 σ-대수에 대한 판을 얻는다."
requires: [filtration-and-martingale, probability-space, independence-of-sigma-algebras, conditional-expectation-given-a-sigma-algebra, properties-of-conditional-expectation, measurable-function, termwise-integration-of-series-for-a-measure, termwise-integration-of-nonnegative-series, finite-sum-of-reals]
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "4장 1절 Definition 1.8, Proposition 1.10 (pp.97–98), Remark 1.11, Definition 1.13, Proposition 1.15, Remark 1.16 (p.98), Exercise 1.17, Proposition 1.18 (p.99), Proposition 1.19 (pp.99–100)"
    checked: original
    note: "출처는 {T ≤ n} ∈ F_n 으로 멈춤 시각을, A ∩ {T ≤ n} ∈ F_n 으로 그 σ-대수를 정한다. 이 항목은 등호 {τ = n} 으로 정하고 두 꼴이 같음을 (1)과 (2)에서 보인다. 4장 1절은 멈춘 값을 유계이거나 거의 확실히 유한한 멈춤 시각에서 다루고, 이 항목은 τ = ∞ 인 점에서 0 으로 정한다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "Probability/Martingale/OptionalSampling.lean:83"
    checked: original
    note: "라이브러리의 이 정리는 값이 가산 개이고 n 이하인 멈춤 시각에서 멈춘 값이 f n 의 조건부 기댓값과 거의 확실히 같다는 것이다. 이 항목의 (4)는 적분가능한 확률변수 X 하나의 판들을 이어 붙이고 τ 가 유계이기를 요구하지 않는다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.4절 Definition 2.4.1 (p.30), Example 2.4.2, Definition 2.4.4 (p.31)"
    checked: original
    note: "출처도 이산 시각에서 {τ ≤ n} ∈ F_n 으로 멈춤 시각을 정한다(p.30). 반례 '마지막으로 앞면이 나온 시각'은 출처 Example 2.4.2(p.31)와 같은 발상이다. 출처는 연속 시각의 과정이 값 a 에 마지막으로 닿는 시각이 멈춤 시각이 아니라고 적는다. Definition 2.4.4 는 사건을 F_∞ 에서 고르고, 이 항목은 F 에서 고른다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---
:::statement
확률공간, 사건, 확률변수와 기댓값은 [[probability-space|확률공간과 확률변수]]의 것이고, 부분 σ-대수는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이며, 여과와 적응된 열은 [[filtration-and-martingale|여과와 마팅게일]]의 것이다. $\mathcal{G}$-판은 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이고, 유한 합은 [[finite-sum-of-reals|실수의 유한 합]]을 점마다 쓴 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $(\mathcal{F}_n)_{n \ge 0}$은 $\mathcal{F}$의 여과이고, $k$, $n$은 $0$ 이상인 정수이다. $\infty$는 모든 정수보다 크고, $\infty$에 $0$ 이상인 정수나 $\infty$를 더하면 $\infty$라고 한다.

**멈춤 시각.** 함수 $\tau : \Omega \to \{0, 1, 2, \dots\} \cup \{\infty\}$가 모든 $n$에서 $\{\tau = n\} \in \mathcal{F}_n$을 만족하면 $\tau$를 $(\mathcal{F}_n)$에 대한 **멈춤 시각**(stopping time)이라 한다.

**멈춤 시각의 σ-대수.** 멈춤 시각 $\tau$에 대하여
$$
\begin{aligned}
&\mathcal{F}_\tau = \{A \in \mathcal{F} : \\
&\quad \text{모든 } n \text{에서 } A \cap \{\tau = n\} \in \mathcal{F}_n\}
\end{aligned}
$$
으로 정하고 **$\tau$까지의 σ-대수**(σ-algebra of events up to $\tau$)라 한다.

**멈춘 값과 멈춘 과정.** $(X_n)_{n \ge 0}$이 확률변수열이고 $\tau$가 멈춤 시각일 때, $\tau(\omega) < \infty$이면 $X_\tau(\omega) = X_{\tau(\omega)}(\omega)$, $\tau(\omega) = \infty$이면 $X_\tau(\omega) = 0$으로 정한다. 열 $(X_{\min\{\tau, n\}})_{n \ge 0}$을 $\tau$에서 **멈춘 과정**(stopped process)이라 한다.

다음이 성립한다. 아래에서 $\rho$, $\tau$는 멈춤 시각이다.

1. (판정과 연산)
   - (i) 함수 $\tau : \Omega \to \{0, 1, 2, \dots\} \cup \{\infty\}$에 대하여 다음 셋은 서로 같은 말이다. $\tau$가 멈춤 시각이다. 모든 $n$에서 $\{\tau \le n\} \in \mathcal{F}_n$이다. 모든 $n$에서 $\{\tau > n\} \in \mathcal{F}_n$이다. $\tau$가 멈춤 시각이면 $\{\tau = \infty\}$는 사건이고, 모든 $k \ge 1$에서 $\{\tau \ge k\} \in \mathcal{F}_{k-1}$이다.
   - (ii) 값이 $0$ 이상인 정수나 $\infty$인 상수함수는 멈춤 시각이고, $\min\{\rho, \tau\}$, $\max\{\rho, \tau\}$, $\rho + \tau$도 멈춤 시각이다.
   - (iii) (처음 드는 시각) $n$마다 $E_n \in \mathcal{F}_n$이 정해져 있을 때, $\omega \in E_n$인 가장 작은 $n$(없으면 $\infty$)을 $\omega$에서의 값으로 하는 함수는 멈춤 시각이다. 특히 $(X_n)$이 적응된 열이고 $B$가 보렐 집합이면, $n \ge \rho(\omega)$이고 $X_n(\omega) \in B$인 가장 작은 $n$(없으면 $\infty$)을 값으로 하는 함수는 멈춤 시각이다.
2. ($\tau$까지의 σ-대수)
   - (i) $\mathcal{F}_\tau$는 $\mathcal{F}$의 부분 σ-대수이다. 사건 $A$가 $\mathcal{F}_\tau$의 원소인 것은 정확히 모든 $n$에서 $A \cap \{\tau \le n\} \in \mathcal{F}_n$일 때이다. $\tau$가 값이 $n$인 상수함수이면 $\mathcal{F}_\tau = \mathcal{F}_n$이다. $\{\tau = \infty\}$에 포함되는 사건은 모두 $\mathcal{F}_\tau$의 원소이다.
   - (ii) $A \in \mathcal{F}_\rho$이면 $A \cap \{\rho \le \tau\} \in \mathcal{F}_{\min\{\rho, \tau\}}$이다. 모든 점에서 $\rho \le \tau$이면 $\mathcal{F}_\rho \subseteq \mathcal{F}_\tau$이다. 또 $\mathcal{F}_{\min\{\rho, \tau\}} = \mathcal{F}_\rho \cap \mathcal{F}_\tau$이고, $\{\rho < \tau\}$, $\{\rho = \tau\}$, $\{\rho \le \tau\}$는 이 σ-대수의 원소이다.
   - (iii) 확률변수 $Z$가 $\mathcal{F}_\tau$-가측인 것은 정확히 모든 $n$에서 $Z\chi_{\{\tau = n\}}$이 $\mathcal{F}_n$-가측일 때이다.
3. (멈춘 값의 가측성) $(X_n)$이 적응된 열이면 $X_\tau$는 $\mathcal{F}_\tau$-가측인 확률변수이고, 멈춘 과정은 적응된 열이다. 또 모든 $n$에서
   $$
   \begin{aligned}
   &X_{\min\{\tau, n\}} = X_0 \\
   &\quad + \sum_{k=1}^{n} \chi_{\{\tau \ge k\}}(X_k - X_{k-1})
   \end{aligned}
   $$
   이다.
4. (판 이어 붙이기) $X$가 적분가능한 확률변수이고, 모든 $n$에서 $Y_n$이 $X$의 $\mathcal{F}_n$-판인 확률변수열 $(Y_n)_{n \ge 0}$이 주어졌다고 하자. $\tau(\omega) < \infty$이면 $Y(\omega) = Y_{\tau(\omega)}(\omega)$, $\tau(\omega) = \infty$이면 $Y(\omega) = X(\omega)$로 정한 $Y$는 $X$의 $\mathcal{F}_\tau$-판이다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space with a filtration $(\mathcal{F}_n)_{n \ge 0}$; $k, n$ are nonnegative integers, $\infty$ exceeds every integer, and adding a nonnegative integer or $\infty$ to $\infty$ gives $\infty$.

**Stopping time.** A function $\tau : \Omega \to \{0, 1, 2, \dots\} \cup \{\infty\}$ with $\{\tau = n\} \in \mathcal{F}_n$ for all $n$ is a **stopping time** with respect to $(\mathcal{F}_n)$.

**σ-algebra of a stopping time.** For a stopping time $\tau$ put $\mathcal{F}_\tau = \{A \in \mathcal{F} : A \cap \{\tau = n\} \in \mathcal{F}_n \text{ for all } n\}$, the **σ-algebra of events up to $\tau$**.

**Stopped value and stopped process.** For a sequence $(X_n)_{n \ge 0}$ of random variables let $X_\tau(\omega) = X_{\tau(\omega)}(\omega)$ if $\tau(\omega) < \infty$ and $X_\tau(\omega) = 0$ if $\tau(\omega) = \infty$. The sequence $(X_{\min\{\tau, n\}})_{n \ge 0}$ is the **stopped process** at $\tau$.

Let $\rho, \tau$ be stopping times.

1. (i) For $\tau : \Omega \to \{0, 1, 2, \dots\} \cup \{\infty\}$ the following are equivalent: $\tau$ is a stopping time; $\{\tau \le n\} \in \mathcal{F}_n$ for all $n$; $\{\tau > n\} \in \mathcal{F}_n$ for all $n$. If $\tau$ is a stopping time, then $\{\tau = \infty\}$ is an event and $\{\tau \ge k\} \in \mathcal{F}_{k-1}$ for all $k \ge 1$. (ii) Constant functions with value a nonnegative integer or $\infty$ are stopping times, and so are $\min\{\rho, \tau\}$, $\max\{\rho, \tau\}$ and $\rho + \tau$. (iii) Given $E_n \in \mathcal{F}_n$ for each $n$, the function whose value at $\omega$ is the least $n$ with $\omega \in E_n$ ($\infty$ if there is none) is a stopping time. In particular, if $(X_n)$ is adapted and $B$ is a Borel set, the least $n \ge \rho(\omega)$ with $X_n(\omega) \in B$ ($\infty$ if there is none) defines a stopping time.
2. (i) $\mathcal{F}_\tau$ is a sub-σ-algebra of $\mathcal{F}$. An event $A$ belongs to $\mathcal{F}_\tau$ exactly when $A \cap \{\tau \le n\} \in \mathcal{F}_n$ for all $n$. If $\tau$ is the constant $n$, then $\mathcal{F}_\tau = \mathcal{F}_n$. Every event contained in $\{\tau = \infty\}$ belongs to $\mathcal{F}_\tau$. (ii) If $A \in \mathcal{F}_\rho$, then $A \cap \{\rho \le \tau\} \in \mathcal{F}_{\min\{\rho, \tau\}}$. If $\rho \le \tau$ everywhere, then $\mathcal{F}_\rho \subseteq \mathcal{F}_\tau$. Moreover $\mathcal{F}_{\min\{\rho, \tau\}} = \mathcal{F}_\rho \cap \mathcal{F}_\tau$, and this σ-algebra contains $\{\rho < \tau\}$, $\{\rho = \tau\}$ and $\{\rho \le \tau\}$. (iii) A random variable $Z$ is $\mathcal{F}_\tau$-measurable exactly when $Z\chi_{\{\tau = n\}}$ is $\mathcal{F}_n$-measurable for all $n$.
3. If $(X_n)$ is adapted, then $X_\tau$ is an $\mathcal{F}_\tau$-measurable random variable and the stopped process is adapted. Moreover $X_{\min\{\tau, n\}} = X_0 + \sum_{k=1}^{n} \chi_{\{\tau \ge k\}}(X_k - X_{k-1})$ for all $n$.
4. Let $X$ be integrable and let a sequence $(Y_n)_{n \ge 0}$ be given in which $Y_n$ is an $\mathcal{F}_n$-version of $X$ for every $n$. Then the function $Y$ with $Y(\omega) = Y_{\tau(\omega)}(\omega)$ if $\tau(\omega) < \infty$ and $Y(\omega) = X(\omega)$ if $\tau(\omega) = \infty$ is an $\mathcal{F}_\tau$-version of $X$.
:::

## 직관

멈춤 시각은 그때까지 본 것만으로 "지금 멈춘다"를 결정하는 규칙입니다. 주가가 처음으로 $100$을 넘는 날에 판다는 규칙은 그날까지의 주가로 결정됩니다. 올해 가장 높은 날에 판다는 규칙은 남은 날의 주가를 보아야 결정되므로 멈춤 시각이 아닐 수 있습니다.

멈추는 시각이 경우마다 다르므로 멈출 때까지 쌓은 정보도 경우마다 다릅니다. $\mathcal{F}_\tau$는 그 정보를 한 σ-대수로 모은 것입니다. 시각 $n$에 멈춘 경우에는 $\mathcal{F}_n$의 물음에만 답할 수 있고, 끝내 멈추지 않은 경우에는 $\mathcal{F}$의 모든 물음에 답할 수 있다고 봅니다. 마지막 약속 덕분에 (4)에서 $\{\tau = \infty\}$인 점에는 $X$의 값을 그대로 씁니다.

(4)는 시각마다 만들어 둔 어림을 멈춘 시각의 것으로 읽으면 그것이 멈출 때까지의 정보로 만든 어림이라는 말입니다. 시각 $3$에 멈춘 경우에는 시각 $3$의 어림을 읽습니다.

[[stopping-times-on-a-path-space|경로 공간 위의 멈춤 시각과 선택적 멈춤]]에서는 "$\{\tau = n\}$이 처음 $n + 1$개의 좌표로 정해진다"고 적었습니다. 이 항목은 그 자리에 $\mathcal{F}_n$의 원소라는 말을 놓은 것입니다. 멈추지 않은 점에서 멈춘 값을 $0$으로 두는 약속도 그 항목과 같습니다.

## 증명

:::idea
모든 주장은 $\Omega$를 $\{\tau = n\}$들과 $\{\tau = \infty\}$로 나누어 조각마다 확인한다. 시각 $n$의 조각에서는 $\mathcal{F}_n$의 일이 된다.
:::

:::hint
(2)의 (ii)에서는 $\min\{\rho, \tau\} = n$이고 $\rho \le \tau$인 점이 $\rho = n$이고 $\tau \ge n$인 점이라는 것을 쓰라.
:::

:::hint
(4)에서 $Y$의 적분가능성은 조각마다 $|Y_n|$의 적분을 $|X|$의 적분으로 막아 얻는다.
:::

:::proof
**(1)** (i) $\{\tau \le n\} = \bigcup_{k \le n} \{\tau = k\}$이고 $k \le n$이면 $\mathcal{F}_k \subseteq \mathcal{F}_n$이므로 첫째에서 둘째가 나온다. $\{\tau > n\}$은 $\{\tau \le n\}$의 여집합이므로 둘째와 셋째는 같은 말이다. $\{\tau = n\}$은 $n = 0$이면 $\{\tau \le 0\}$, $n \ge 1$이면 $\{\tau \le n\} - \{\tau \le n - 1\}$이므로 둘째에서 첫째가 나온다. $\{\tau = \infty\}$는 $\{\tau > n\}$들의 교집합이고, $\{\tau \ge k\} = \{\tau > k - 1\}$이다.

(ii) 상수함수에서는 $\{\tau = n\}$이 $\emptyset$이거나 $\Omega$이다. $\{\min\{\rho, \tau\} \le n\} = \{\rho \le n\} \cup \{\tau \le n\}$, $\{\max\{\rho, \tau\} \le n\} = \{\rho \le n\} \cap \{\tau \le n\}$이고, $\{\rho + \tau = n\}$은 $0 \le k \le n$인 $\{\rho = k\} \cap \{\tau = n - k\}$의 합집합이다.

(iii) 이 함수가 $n$ 이하인 점 전체는 $\bigcup_{k \le n} E_k$이고 $\mathcal{F}_n$의 원소이다. 둘째 문장은 $E_n = \{\rho \le n\} \cap \{X_n \in B\}$인 경우이다.

**(2)** (i) $\Omega \cap \{\tau = n\} \in \mathcal{F}_n$이므로 $\Omega \in \mathcal{F}_\tau$이다. $A \in \mathcal{F}_\tau$이면 $(\Omega - A) \cap \{\tau = n\} = \{\tau = n\} - (A \cap \{\tau = n\})$이고, 가산 합집합은 $\{\tau = n\}$과의 교집합과 순서를 바꿀 수 있다. 따라서 $\mathcal{F}_\tau$는 σ-대수이다. $A \cap \{\tau \le n\}$은 $k \le n$인 $A \cap \{\tau = k\}$의 합집합이고, 거꾸로 $A \cap \{\tau = n\} = (A \cap \{\tau \le n\}) \cap \{\tau = n\}$이므로 둘째 문장이 성립한다. $\tau$가 상수 $n$이면 조건은 $A \in \mathcal{F}_n$ 하나이다($\emptyset$은 모든 $\mathcal{F}_k$의 원소이다). $A \subseteq \{\tau = \infty\}$이면 모든 $A \cap \{\tau = n\}$이 $\emptyset$이다.

(ii) $\theta = \min\{\rho, \tau\}$로 쓰자. $\theta = n$이고 $\rho \le \tau$인 것은 $\rho = n$이고 $\tau \ge n$인 것이므로
$$
\begin{aligned}
&A \cap \{\rho \le \tau\} \cap \{\theta = n\} \\
&\quad = (A \cap \{\rho = n\}) \cap \{\tau \ge n\}
\end{aligned}
$$
이다. $\{\tau \ge 0\} = \Omega$이고 $n \ge 1$이면 $\{\tau \ge n\} \in \mathcal{F}_{n-1}$이므로 이것은 $\mathcal{F}_n$의 원소이다.

모든 점에서 $\rho \le \tau$이고 $A \in \mathcal{F}_\rho$이면 $A \cap \{\tau = n\} = (A \cap \{\rho \le n\}) \cap \{\tau = n\}$이므로 (i)에 의해 $A \in \mathcal{F}_\tau$이다. 그래서 $\mathcal{F}_\theta \subseteq \mathcal{F}_\rho \cap \mathcal{F}_\tau$이다. 거꾸로 $A$가 두 σ-대수에 모두 들면 $A \cap \{\theta \le n\} = (A \cap \{\rho \le n\}) \cup (A \cap \{\tau \le n\})$은 $\mathcal{F}_n$의 원소이므로 $A \in \mathcal{F}_\theta$이다. 첫 문장에 $A = \Omega$를 넣으면 $\{\rho \le \tau\} \in \mathcal{F}_\theta$이고, $\rho$와 $\tau$를 바꾸면 $\{\tau \le \rho\} \in \mathcal{F}_\theta$이다. 나머지 두 집합은 이 둘의 교집합과 차집합이다.

(iii) $Z\chi_{\{\tau = n\}}$의 값은 $\{\tau = n\}$에서 $Z$, 그 밖에서 $0$이다. $Z$가 $\mathcal{F}_\tau$-가측이면 모든 실수 $c$에서 $\{Z\chi_{\{\tau = n\}} \le c\}$는 $\{Z \le c\} \cap \{\tau = n\} \in \mathcal{F}_n$이거나 이것과 $\{\tau \ne n\}$의 합집합이다. 거꾸로 $\{Z \le c\} \cap \{\tau = n\} = \{Z\chi_{\{\tau = n\}} \le c\} \cap \{\tau = n\}$이므로 모든 $Z\chi_{\{\tau = n\}}$이 $\mathcal{F}_n$-가측이면 $\{Z \le c\} \in \mathcal{F}_\tau$이다. 두 방향 모두 [[measurable-function|가측함수]]의 (2)로 판정했다.

**(3)** 실수 $c$에 대하여 $\{X_\tau \le c\}$는 $\{X_n \le c\} \cap \{\tau = n\}$들의 합집합이거나, $c \ge 0$이면 여기에 $\{\tau = \infty\}$를 더한 것이다. 따라서 $X_\tau$는 확률변수이다. $X_\tau\chi_{\{\tau = n\}} = X_n\chi_{\{\tau = n\}}$은 $\mathcal{F}_n$-가측이므로 (2)의 (iii)에 의해 $X_\tau$는 $\mathcal{F}_\tau$-가측이다. 이것을 멈춤 시각 $\min\{\tau, n\}$에 쓰면 $X_{\min\{\tau, n\}}$은 $\mathcal{F}_{\min\{\tau, n\}}$-가측이고, (2)의 (ii)와 (i)에 의해 $\mathcal{F}_{\min\{\tau, n\}} \subseteq \mathcal{F}_n$이다. 마지막 식의 오른쪽에서 $\chi_{\{\tau \ge k\}}$가 $1$인 것은 $k \le \min\{\tau, n\}$인 항들이므로 그 합은 $X_{\min\{\tau, n\}} - X_0$이다.

**(4)** $\{Y \le c\}$는 $\{Y_n \le c\} \cap \{\tau = n\}$들과 $\{X \le c\} \cap \{\tau = \infty\}$의 합집합이므로 $Y$는 확률변수이다. $\{\tau = n\} \in \mathcal{F}_n$이므로 [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (2)의 (iii)에 의해 $\mathbb{E}(|Y|; \tau = n) = \mathbb{E}(|Y_n|; \tau = n) \le \mathbb{E}(|X|; \tau = n)$이다. 이것들과 $\mathbb{E}(|Y|; \tau = \infty) = \mathbb{E}(|X|; \tau = \infty)$를 더하면 [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (1)에 의해 $\mathbb{E}(|Y|) \le \mathbb{E}(|X|)$이다. 그래서 $Y$는 적분가능하다.

$Y\chi_{\{\tau = n\}} = Y_n\chi_{\{\tau = n\}}$은 $\mathcal{F}_n$-가측이므로 (2)의 (iii)에 의해 $Y$는 $\mathcal{F}_\tau$-가측이다. $A \in \mathcal{F}_\tau$이면 $A \cap \{\tau = n\} \in \mathcal{F}_n$이므로 (CE2)에 의해
$$
\begin{aligned}
&\mathbb{E}(Y; A \cap \{\tau = n\}) \\
&\quad = \mathbb{E}(Y_n; A \cap \{\tau = n\}) \\
&\quad = \mathbb{E}(X; A \cap \{\tau = n\})
\end{aligned}
$$
이고, $A \cap \{\tau = \infty\}$에서는 $Y = X$이다. $Y$와 $X$가 적분가능하므로 [[termwise-integration-of-series-for-a-measure|함수항 급수의 항별 적분]]의 (3)에 의해 조각 위의 적분을 모두 더할 수 있고, $\mathbb{E}(Y; A) = \mathbb{E}(X; A)$이다.
:::

## 예시와 반례

:::example[동전 두 번과 일찍 멈추기]
동전을 두 번 던져 $\Omega = \{\mathrm{HH}, \mathrm{HT}, \mathrm{TH}, \mathrm{TT}\}$라 하고, $\mathcal{F}_0 = \{\emptyset, \Omega\}$, $\mathcal{F}_1$을 $\{\mathrm{HH}, \mathrm{HT}\}$가 생성한 σ-대수, $n \ge 2$이면 $\mathcal{F}_n = \mathscr{P}(\Omega)$라 합시다. 첫 번이 앞면 H이면 시각 $1$에, 아니면 시각 $2$에 멈추는 규칙 $\tau$는 멈춤 시각입니다.
$A \in \mathcal{F}_\tau$인 것은 $A \cap \{\mathrm{HH}, \mathrm{HT}\}$가 $\mathcal{F}_1$의 원소라는 것, 곧 HH와 HT를 함께 갖거나 함께 갖지 않는다는 것입니다. TH와 TT는 자유롭게 넣고 뺄 수 있습니다. 그래서 $\mathcal{F}_\tau$의 원소는 $8$개입니다. $\mathcal{F}_1$의 원소는 $4$개, $\mathcal{F}_2$의 원소는 $16$개입니다.
:::

:::counterexample[마지막으로 앞면이 나온 시각]
앞의 예에서 두 번 가운데 마지막으로 앞면이 나온 시각(앞면이 없으면 $0$)을 $\tau$라 합시다. $\{\tau = 1\} = \{\mathrm{HT}\}$는 $\mathcal{F}_1$의 원소가 아닙니다. 첫 번이 앞면일 때 그것이 마지막인지는 둘째 번을 보아야 알 수 있습니다.
:::

:::counterexample[멈춤 시각보다 하나 앞선 시각]
앞의 예에서 처음으로 앞면이 나온 시각을 $\tau$(없으면 $\infty$)라 하고 $\rho = \tau - 1$이라 합시다($\infty - 1 = \infty$로 둡니다). $\{\rho = 0\} = \{\mathrm{HH}, \mathrm{HT}\}$는 $\mathcal{F}_0$의 원소가 아닙니다. 곧 앞면이 나온다는 것을 미리 알 수는 없습니다.
:::

## 확인 질문

:::check[$\mathcal{F}_\tau$의 정의에서 $A \in \mathcal{F}$라는 조건을 빼면 무엇이 달라지는가?]
$\tau = \infty$인 점들의 부분집합에는 아무 조건이 붙지 않게 되어, $\mathcal{F}$에 들지 않는 집합이 섞일 수 있습니다. $\tau$가 $\infty$를 값으로 갖지 않으면 $A = \bigcup_n (A \cap \{\tau = n\})$이므로 그 조건은 저절로 성립합니다.
:::

:::check[(4)에서 $Y$ 대신 $\{\tau = \infty\}$에서 $0$인 함수를 쓰면 판이 되는가?]
$P(\tau = \infty) = 0$이거나 그 위에서 거의 확실히 $X = 0$이면 됩니다. 아니면 $A = \{\tau = \infty, X > 0\}$이나 $A = \{\tau = \infty, X < 0\}$ 가운데 확률이 양수인 것이 $\mathcal{F}_\tau$의 원소이고, 그 위에서 $X$의 적분이 $0$이 아닙니다.
:::
