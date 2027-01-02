---
title: 라데마허 복잡도와 일반화 한계
title_en: Generalization Bounds via Rademacher Complexity
aliases: [라데마허 일반화 한계, 자료로 구하는 일반화 한계, Rademacher generalization bound, data-dependent generalization bound]
kind: theorem
field: statistics
msc: ["68Q32", "60E15"]
level: undergrad
summary: "높은 확률로 함수류의 모든 함수의 참 평균이 표본평균에 라데마허 복잡도의 두 배와 표본의 길이의 제곱근에 반비례하는 항을 더한 것을 넘지 않는다. 참 분포를 몰라도 구할 수 있는, 표본에서의 복잡도로 쓴 꼴도 증명한다."
requires: [supervised-learning-problem, rademacher-complexity, symmetrization-inequality, exponential-function, natural-logarithm, empirical-risk-minimization, mcdiarmid-inequality, finite-class-rademacher-bound, no-free-lunch-theorem]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.8절 Rademacher complexity, 식 (207)–(209), p. 67; Theorem 9, 식 (220)–(224), p. 70"
    checked: original
    note: "출처는 경험위험을 가장 작게 하는 가설의 초과위험에 대해 진술하고, 이 항목은 함수류의 모든 함수에 대한 부등식으로 진술한다. 맥디아미드 부등식을 쓰는 단계는 식 (209)와 같다."
  - ref: ma-machine-learning-theory-notes
    loc: "4장 Generalization Bounds via Uniform Convergence, Theorem 4.18, p. 34–35; Remark 4.20, p. 35"
    checked: original
    note: "Theorem 4.18 은 (3)에서 두 평균을 맞바꾼 문장에 해당한다. 출처는 값이 0 과 1 사이인 함수에서 표본평균에서 참 평균을 뺀 차를 어림한다. Remark 4.20 은 평균한 복잡도로 쓰는 (2)의 꼴이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자료분포 $\mu$와 그 표본공간 $T$, $T^n$, $\mathbb{E}_\mu$, $P_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, 라데마허 복잡도 $\mathfrak{R}_s(F)$, $\mathfrak{R}_{\mu, n}(F)$는 [[rademacher-complexity|라데마허 복잡도]]의 것이며, 표본평균 $\mathbb{E}_s(f)$와 $\Phi_F$, $\Psi_F$는 [[symmetrization-inequality|대칭화 부등식]]의 것이다. 지수함수 $\exp$와 자연로그 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]의 것이다.

$n$은 자연수, $\mu$는 $Z = X \times Y$ 위의 자료분포, $a < b$는 실수이고, $F$는 $Z$에서 $\mathbb{R}$로의 함수의 공집합이 아닌 집합으로서 모든 $f \in F$와 $z \in T$에서 $a \le f(z) \le b$라 하자.

1. (기댓값 가까이에 모이기) $G$가 $\Phi_F$, $\Psi_F$와, $s$에서의 값이 $\mathfrak{R}_s(F)$, $-\mathfrak{R}_s(F)$인 함수 가운데 하나이고 $\lambda \ge 0$이면
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(G(s) \ge \mathbb{E}_{\mu^n}(G) + \lambda\bigr) \\
   &\quad \le \exp\Bigl(-\frac{2n\lambda^2}{(b - a)^2}\Bigr)
   \end{aligned}
   $$
   이다.
2. (평균한 복잡도로 쓴 한계) $0 < \delta < 1$이면 확률 $1 - \delta$ 이상으로 모든 $f \in F$에서
   $$
   \begin{aligned}
   \mathbb{E}_\mu(f) &\le \mathbb{E}_s(f) + 2\,\mathfrak{R}_{\mu, n}(F) \\
   &\quad + (b - a)\sqrt{\frac{\ln(1/\delta)}{2n}}
   \end{aligned}
   $$
   이다. $\mathbb{E}_\mu(f)$와 $\mathbb{E}_s(f)$를 맞바꾼 문장도 성립한다.
3. (표본에서의 복잡도로 쓴 한계) $0 < \delta < 1$이면 확률 $1 - \delta$ 이상으로 모든 $f \in F$에서
   $$
   \begin{aligned}
   \mathbb{E}_\mu(f) &\le \mathbb{E}_s(f) + 2\,\mathfrak{R}_s(F) \\
   &\quad + 3(b - a)\sqrt{\frac{\ln(2/\delta)}{2n}}
   \end{aligned}
   $$
   이다. $\mathbb{E}_\mu(f)$와 $\mathbb{E}_s(f)$를 맞바꾼 문장도 성립한다.
4. (양쪽) $0 < \delta < 1$이면 확률 $1 - \delta$ 이상으로
   $$
   \begin{aligned}
   &\sup_{f \in F} |\mathbb{E}_s(f) - \mathbb{E}_\mu(f)| \\
   &\quad \le 2\,\mathfrak{R}_{\mu, n}(F) + (b - a)\sqrt{\frac{\ln(2/\delta)}{2n}}
   \end{aligned}
   $$
   이다.
5. (0–1 손실) $Y = \{-1, 1\}$이고 $\mathcal{H} \subseteq Y^X$가 공집합이 아닌 가설류이며 $0 < \delta < 1$이라 하자. $s = ((x_1, y_1), \dots, (x_n, y_n))$에 대하여 $x = (x_1, \dots, x_n)$으로 쓴다. 확률 $1 - \delta$ 이상으로 모든 $h \in \mathcal{H}$에서
   $$
   \begin{aligned}
   \operatorname{risk}_\mu(h) &\le \operatorname{risk}_s(h) + \mathfrak{R}_x(\mathcal{H}) \\
   &\quad + 3\sqrt{\frac{\ln(2/\delta)}{2n}}
   \end{aligned}
   $$
   이다. $\operatorname{risk}_s$는 [[empirical-risk-minimization|경험위험]]이다.
:::

:::english
Data distributions $\mu$ with sample space $T$, $T^n$, $\mathbb{E}_\mu$ and $P_{\mu^n}$ are as in the definition of the supervised learning problem; $\mathfrak{R}_s(F)$ and $\mathfrak{R}_{\mu, n}(F)$ are the Rademacher complexities; the sample mean $\mathbb{E}_s(f)$ and $\Phi_F$, $\Psi_F$ are as in the symmetrization inequality; $\exp$ and $\ln$ are the exponential function and the natural logarithm.

Let $n$ be a natural number, $\mu$ a data distribution on $Z = X \times Y$, $a < b$ real numbers, and $F$ a nonempty set of functions from $Z$ to $\mathbb{R}$ with $a \le f(z) \le b$ for all $f \in F$ and $z \in T$.

1. (Concentration at the expectation) If $G$ is one of $\Phi_F$, $\Psi_F$ and the functions with values $\mathfrak{R}_s(F)$ and $-\mathfrak{R}_s(F)$ at $s$, and $\lambda \ge 0$, then
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(G(s) \ge \mathbb{E}_{\mu^n}(G) + \lambda\bigr) \\
   &\quad \le \exp\Bigl(-\frac{2n\lambda^2}{(b - a)^2}\Bigr) .
   \end{aligned}
   $$
2. (Bound with the averaged complexity) If $0 < \delta < 1$, then with probability at least $1 - \delta$ every $f \in F$ satisfies
   $$
   \begin{aligned}
   \mathbb{E}_\mu(f) &\le \mathbb{E}_s(f) + 2\,\mathfrak{R}_{\mu, n}(F) \\
   &\quad + (b - a)\sqrt{\frac{\ln(1/\delta)}{2n}} .
   \end{aligned}
   $$
   The statement with $\mathbb{E}_\mu(f)$ and $\mathbb{E}_s(f)$ interchanged also holds.
3. (Bound with the complexity on the sample) If $0 < \delta < 1$, then with probability at least $1 - \delta$ every $f \in F$ satisfies
   $$
   \begin{aligned}
   \mathbb{E}_\mu(f) &\le \mathbb{E}_s(f) + 2\,\mathfrak{R}_s(F) \\
   &\quad + 3(b - a)\sqrt{\frac{\ln(2/\delta)}{2n}} .
   \end{aligned}
   $$
   The statement with $\mathbb{E}_\mu(f)$ and $\mathbb{E}_s(f)$ interchanged also holds.
4. (Two-sided form) If $0 < \delta < 1$, then with probability at least $1 - \delta$
   $$
   \begin{aligned}
   &\sup_{f \in F} |\mathbb{E}_s(f) - \mathbb{E}_\mu(f)| \\
   &\quad \le 2\,\mathfrak{R}_{\mu, n}(F) + (b - a)\sqrt{\frac{\ln(2/\delta)}{2n}} .
   \end{aligned}
   $$
5. (0–1 loss) Let $Y = \{-1, 1\}$, let $\mathcal{H} \subseteq Y^X$ be a nonempty hypothesis class and $0 < \delta < 1$. For $s = ((x_1, y_1), \dots, (x_n, y_n))$ write $x = (x_1, \dots, x_n)$. With probability at least $1 - \delta$ every $h \in \mathcal{H}$ satisfies
   $$
   \begin{aligned}
   \operatorname{risk}_\mu(h) &\le \operatorname{risk}_s(h) + \mathfrak{R}_x(\mathcal{H}) \\
   &\quad + 3\sqrt{\frac{\ln(2/\delta)}{2n}} .
   \end{aligned}
   $$
   Here $\operatorname{risk}_s$ is the empirical risk.
:::

## 직관

여론조사에서 만 명에게 물었다면 한 사람의 답이 바뀌어도 결과는 만분의 일만큼만 움직입니다. 이렇게 한 사람 한 사람의 몫이 작은 양은 그 평균에서 멀리 벗어나기 어렵습니다. 모든 함수의 오차 가운데 가장 큰 것도 그렇습니다. 상한을 잡는 일이 복잡해 보여도, 자료점 하나를 바꾸면 그 값은 $(b - a)/n$까지만 움직입니다. 그래서 [[symmetrization-inequality|대칭화 부등식]]이 말해 주는 평균의 한계가 거의 모든 표본에서의 한계로 바뀝니다.

한계는 세 부분으로 되어 있습니다. 표본평균은 눈에 보이는 성적이고, 복잡도는 함수류가 아무 뜻 없는 부호에도 맞출 수 있는 힘이며, 마지막 항은 표본이 우연히 이상할 몫입니다. 함수류를 키우면 가장 좋은 성적은 더 작은 표본평균으로 내려갈 수 있지만, 복잡도는 그대로이거나 커집니다.

(2)의 $\mathfrak{R}_{\mu, n}(F)$는 $\mu$를 알아야 구할 수 있습니다. (3)은 그것을 손에 든 표본에서의 $\mathfrak{R}_s(F)$로 바꿉니다. 그 대가로 마지막 항이 세 배 넘게 커집니다.

## 증명

:::idea
네 함수 모두 자료점 하나를 바꿀 때 $(b - a)/n$까지만 움직이므로 맥디아미드 부등식을 쓸 수 있다. 기댓값은 대칭화 부등식으로 누른다.
:::

:::hint
$s$와 $\tilde{s}$가 한 자리에서만 다르면 모든 $f$에서 $\mathbb{E}_s(f)$와 $\mathbb{E}_{\tilde{s}}(f)$의 차는 얼마 이하인가?
:::

:::hint
(3)에서는 실패할 확률 $\delta$를 반씩 나누어 $\Phi_F$와 $-\mathfrak{R}_s(F)$에 쓴다.
:::

:::proof
$\gamma = (b - a)/n$이라 하자.

**(1)** $s, \tilde{s} \in T^n$이 한 자리에서만 다르다고 하자. 모든 $f \in F$에서 $|\mathbb{E}_s(f) - \mathbb{E}_{\tilde{s}}(f)| \le \gamma$이므로 $\mathbb{E}_\mu(f) - \mathbb{E}_s(f) \le \Phi_F(\tilde{s}) + \gamma$이고, 상한을 잡으면 $\Phi_F(s) \le \Phi_F(\tilde{s}) + \gamma$이다. $s$와 $\tilde{s}$를 바꾸어도 같으므로 $|\Phi_F(s) - \Phi_F(\tilde{s})| \le \gamma$이다. $\Psi_F$도 마찬가지이고, $\mathfrak{R}_s(F)$와 $-\mathfrak{R}_s(F)$는 [[rademacher-complexity|라데마허 복잡도]]의 (5)에 의해 그렇다.

$T^n$ 위의 좌표 함수는 학습 문제와 위험의 (5)의 (i)에 의해 서로 독립이다. 따라서 [[mcdiarmid-inequality|맥디아미드 부등식]]의 (1)을 $W = T$, 모든 $c_i = \gamma$로 쓸 수 있고, $v = n\gamma^2 = (b - a)^2/n > 0$이므로 (1)의 부등식을 얻는다.

**(2)** $\lambda = (b - a)\sqrt{\ln(1/\delta)/(2n)}$이면 (1)의 오른쪽은 $\delta$이다. 따라서 확률 $1 - \delta$ 이상으로 $\Phi_F(s) < \mathbb{E}_{\mu^n}(\Phi_F) + \lambda$이고, 대칭화 부등식의 (2)에 의해 오른쪽은 $2\,\mathfrak{R}_{\mu, n}(F) + \lambda$ 이하이다. 모든 $f \in F$에서 $\mathbb{E}_\mu(f) - \mathbb{E}_s(f) \le \Phi_F(s)$이다. 맞바꾼 문장은 $\Psi_F$로 같은 일을 한 것이다.

**(3)** $\lambda = (b - a)\sqrt{\ln(2/\delta)/(2n)}$이면 (1)의 오른쪽은 $\delta/2$이다. $G = \Phi_F$와 $G = -\mathfrak{R}_s(F)$에 쓰면, 두 나쁜 사건의 확률의 합이 $\delta$ 이하이므로 확률 $1 - \delta$ 이상으로
$$
\begin{aligned}
\Phi_F(s) &< 2\,\mathfrak{R}_{\mu, n}(F) + \lambda, \\
\mathfrak{R}_{\mu, n}(F) &< \mathfrak{R}_s(F) + \lambda
\end{aligned}
$$
가 함께 성립한다. 둘째를 첫째에 넣으면 $\Phi_F(s) < 2\,\mathfrak{R}_s(F) + 3\lambda$이다. 맞바꾼 문장은 $\Psi_F$로 얻는다.

**(4)** 같은 $\lambda$에서 $\Phi_F$와 $\Psi_F$에 (1)을 쓰면, 확률 $1 - \delta$ 이상으로 둘 다 $2\,\mathfrak{R}_{\mu, n}(F) + \lambda$보다 작다. $|\mathbb{E}_s(f) - \mathbb{E}_\mu(f)|$는 두 차 가운데 하나이므로 $\Phi_F(s)$와 $\Psi_F(s)$ 가운데 큰 것 이하이다.

**(5)** $h \in \mathcal{H}$에 대하여 $\ell_h(x, y)$를 $h(x) \ne y$이면 $1$, 아니면 $0$으로 정하고 $F = \{\ell_h : h \in \mathcal{H}\}$라 하자. $\mathbb{E}_\mu(\ell_h) = \operatorname{risk}_\mu(h)$이고 $\mathbb{E}_s(\ell_h) = \operatorname{risk}_s(h)$이다. (3)을 $a = 0$, $b = 1$로 쓰고 라데마허 복잡도의 (6)에 의해 $2\,\mathfrak{R}_s(F) = \mathfrak{R}_x(\mathcal{H})$를 넣는다.
:::

## 예시와 반례

:::example[문턱값으로 나누는 가설류]
$X = \mathbb{R}$이고 $\mathcal{H}$가 실수 $t$마다 $x \ge t$이면 $1$, 아니면 $-1$인 가설 전체라 합시다. 표본의 입력이 무엇이든 이 가설들이 입력 위에 남기는 벡터는 $n + 1$개 이하입니다. 그 성분이 $1$과 $-1$이므로 [[finite-class-rademacher-bound|유한집합의 라데마허 복잡도]]의 (2)의 (i)에 의해 $\mathfrak{R}_x(\mathcal{H}) \le \sqrt{2\ln(n + 1)/n}$입니다. $n = 10000$, $\delta = 0.05$이면 이것은 약 $0.0429$이고 (5)의 마지막 항은 약 $0.0407$입니다. 가설이 무한히 많은데도, 확률 $0.95$ 이상으로 모든 문턱값에서 위험은 경험위험보다 $0.084$ 넘게 크지 않습니다.
:::

:::counterexample[복잡도가 줄지 않으면 한계가 쓸모없다]
$X$가 무한집합이고 $\mathcal{H} = \{-1, 1\}^X$이면 표본의 입력이 서로 다를 때 $\mathfrak{R}_x(\mathcal{H}) = 1$입니다. (5)는 위험이 경험위험에 $1$ 넘는 수를 더한 것 이하라고만 말하므로 아무 내용이 없습니다. 표본을 늘려도 마찬가지입니다. 실제로 이 가설류는 배울 수 없습니다. 라벨 $-1$을 $0$으로 바꾸어 읽으면 [[no-free-lunch-theorem|공짜 점심은 없다]]는 정리의 (3)이 됩니다.
:::

## 확인 질문

:::check[$F$가 함수 하나이고 $a = 0$, $b = 1$이면 (2)는 어떤 부등식이 되는가?]
복잡도가 $0$이므로 확률 $1 - \delta$ 이상으로 $\mathbb{E}_\mu(f) \le \mathbb{E}_s(f) + \sqrt{\ln(1/\delta)/(2n)}$입니다. 회프딩 부등식의 한쪽 꼴과 같습니다. 상한을 잡으면서 상수를 잃지 않았습니다.
:::

:::check[$\delta$를 $0.05$에서 $0.0005$로 줄이면 (2)의 마지막 항은 몇 배가 되는가?]
$\sqrt{\ln 2000/\ln 20}$배이고 약 $1.59$배입니다. 실패할 확률을 백분의 일로 줄이는 값이 이만큼입니다.
:::
