---
title: 유한 시각의 최적 정지
title_en: Optimal Stopping in Finite Time
aliases: [최적 정지, 최적 멈춤 시각, optimal stopping, optimal stopping time]
kind: theorem
field: probability
msc: ["60G40"]
level: undergrad
summary: 지금까지 본 것만으로 멈출 때를 정할 때 얻는 보수의 기댓값의 최댓값이 스넬 포락의 처음 기댓값과 같음을 증명한다. 스넬 포락이 보수와 처음 만나는 때가 가장 이른 최적 멈춤 시각이고, 평균 손실이 처음 생기기 직전이 가장 늦은 최적 멈춤 시각이다.
requires: [snell-envelope, finite-supermartingale, optional-stopping-theorem, finite-martingale, conditional-expectation-as-a-function, expectation, linearity-of-expectation, well-ordering-principle, prime-number, absolute-value]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, Appendix B, Theorem 15 의 (a), 식 (15), (16)과 증명 (p.25–26)"
    checked: original
    note: "출처는 (1)에 해당하는 것을 진술한다. 시각 t 부터의 값을 멈춤 시각에 대한 조건부 기댓값의 최댓값으로 정하고, 그 값이 보수와 처음 만나는 시각이 최적임을 다른 최적 멈춤 시각과 견주어 보인다. 이 항목은 두브 분해로 증명한다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Probability/Discrete/SnellAttainment.lean, exists_condExp_stoppedValue_eq_snellEnvelope (177행), integral_snellEnvelope_stopped (195행), snellLargestTime (227행), integral_stoppedValue_snellLargestTime (293행), ae_le_snellLargestTime (312행)"
    checked: original
    note: "(1)과 (3)이 출처의 정리들에 대응한다. 두브 분해로 증명하는 것과 가장 늦은 최적 멈춤 시각을 평균 손실이 처음 생기는 시각으로 정하는 것이 같다. 출처는 정해진 시각 t 대신 멈춤 시각 σ 부터 본 꼴로 진술하고, 등식은 거의 확실히 성립한다는 뜻이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
역사의 자료 $Z_0, \dots, Z_N$, $Z_{\le t}$, 시각 $t$까지로 정해진다는 말, 마팅게일은 [[finite-martingale|유한 시각의 마팅게일]]의 것이고, 멈춤 시각 $\tau$, 멈춘 값 $Y_\tau$, 멈춘 과정은 [[optional-stopping-theorem|선택적 멈춤 정리]]의 것이다. 적응된 열, 두브 분해는 [[finite-supermartingale|유한 시각의 상방 마팅게일과 두브 분해]]의 것이고, $\mathbb{E}(X \mid Z_{\le t})$는 [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 것이다. $N$은 $0$ 이상인 정수이고, $(\Omega, m)$은 $\Omega$가 유한집합이고 모든 $\omega \in \Omega$에서 $m(\omega) > 0$인 이산 확률공간이며, $Z_0, \dots, Z_N$은 그 위의 역사의 자료이다. 확률변수 사이의 등식과 부등식은 모든 $\omega \in \Omega$에서 성립한다는 뜻이다.

$Y_0, \dots, Y_N$을 적응된 열, $U_0, \dots, U_N$을 그 [[snell-envelope|스넬 포락]], $M$, $A$를 $U_0, \dots, U_N$의 두브 분해라 하자. $U_t = M_t - A_t$이다.

**최적 멈춤 시각.** 멈춤 시각 $\tau$가 **최적**(optimal)이라는 것은 정확히 모든 멈춤 시각 $\sigma$에서 $\mathbb{E}(Y_\sigma) \le \mathbb{E}(Y_\tau)$일 때이다. 이런 $\tau$를 찾는 문제를 **최적 정지**(optimal stopping)라 한다.

**처음 만나는 시각과 마지막 시각.** $0 \le t \le N$인 정수 $t$와 $\omega \in \Omega$에 대하여, $t \le s \le N$이고 $U_s(\omega) = Y_s(\omega)$인 정수 $s$ 가운데 가장 작은 것을 $\tau_t(\omega)$로 쓴다. $U_N = Y_N$이므로 그런 $s$가 있다. $0 \le s < N$이고 $A_{s+1}(\omega) > 0$인 정수 $s$가 있으면 그 가운데 가장 작은 것, 없으면 $N$을 $\tau^{\ast}(\omega)$로 쓴다.

다음이 성립한다.

1. (**최적 정지의 값**) $0 \le t \le N$이라 하자.
   - (i) $\sigma$가 모든 $\omega$에서 $\sigma(\omega) \ge t$인 멈춤 시각이면 $\mathbb{E}(Y_\sigma \mid Z_{\le t}) \le U_t$이다.
   - (ii) $\tau_t$는 멈춤 시각이고 $\mathbb{E}(Y_{\tau_t} \mid Z_{\le t}) = U_t$이다.
   - (iii) 모든 멈춤 시각 $\sigma$에서 $\mathbb{E}(Y_\sigma) \le \mathbb{E}(U_0)$이고, $\mathbb{E}(Y_{\tau_0}) = \mathbb{E}(U_0)$이다. 따라서 $\tau_0$은 최적이고, 멈춤 시각 $\tau$가 최적인 것은 정확히 $\mathbb{E}(Y_\tau) = \mathbb{E}(U_0)$일 때이다.
2. (최적의 판정) 멈춤 시각 $\tau$에 대하여 다음 셋은 서로 같은 말이다.
   - (가) $\tau$는 최적이다.
   - (나) $Y_\tau = U_\tau$이고 $A_\tau = 0$이다.
   - (다) $Y_\tau = U_\tau$이고, 멈춘 과정 $U_{\min\{\tau, 0\}}, \dots, U_{\min\{\tau, N\}}$은 마팅게일이다.
3. (**가장 이른 것과 가장 늦은 것**)
   - (i) $\tau^{\ast}$는 최적인 멈춤 시각이다.
   - (ii) 멈춤 시각 $\tau$가 최적인 것은 정확히 $Y_\tau = U_\tau$이고 모든 $\omega$에서 $\tau(\omega) \le \tau^{\ast}(\omega)$일 때이다.
   - (iii) $\tau$가 최적이면 모든 $\omega$에서 $\tau_0(\omega) \le \tau(\omega) \le \tau^{\ast}(\omega)$이다.
:::

:::english
History data $Z_0, \dots, Z_N$, $Z_{\le t}$, being determined by time $t$, and martingales are as in the entry on finite-time martingales; stopping times $\tau$, stopped values $Y_\tau$, and stopped processes are as in the entry on the optional stopping theorem. Adapted sequences and the Doob decomposition are as in the entry on finite-time supermartingales and the Doob decomposition, and $\mathbb{E}(X \mid Z_{\le t})$ is as in the entry on conditional expectation as a function. $N$ is a nonnegative integer, $(\Omega, m)$ is a discrete probability space with $\Omega$ finite and $m(\omega) > 0$ for all $\omega \in \Omega$, and $Z_0, \dots, Z_N$ are history data on it. Equalities and inequalities between random variables mean that they hold at every $\omega \in \Omega$.

Let $Y_0, \dots, Y_N$ be an adapted sequence, $U_0, \dots, U_N$ its Snell envelope, and $M$, $A$ the Doob decomposition of $U_0, \dots, U_N$. Thus $U_t = M_t - A_t$.

**Optimal stopping times.** A stopping time $\tau$ is **optimal** exactly when $\mathbb{E}(Y_\sigma) \le \mathbb{E}(Y_\tau)$ for all stopping times $\sigma$. The problem of finding such a $\tau$ is called **optimal stopping**.

**The first meeting time and the last time.** For an integer $t$ with $0 \le t \le N$ and $\omega \in \Omega$, we write $\tau_t(\omega)$ for the least integer $s$ with $t \le s \le N$ and $U_s(\omega) = Y_s(\omega)$. Such an $s$ exists since $U_N = Y_N$. We write $\tau^{\ast}(\omega)$ for the least integer $s$ with $0 \le s < N$ and $A_{s+1}(\omega) > 0$ if there is one, and $N$ otherwise.

The following hold.

1. (**The value of optimal stopping**) Let $0 \le t \le N$.
   - (i) If $\sigma$ is a stopping time with $\sigma(\omega) \ge t$ for all $\omega$, then $\mathbb{E}(Y_\sigma \mid Z_{\le t}) \le U_t$.
   - (ii) $\tau_t$ is a stopping time and $\mathbb{E}(Y_{\tau_t} \mid Z_{\le t}) = U_t$.
   - (iii) $\mathbb{E}(Y_\sigma) \le \mathbb{E}(U_0)$ for all stopping times $\sigma$, and $\mathbb{E}(Y_{\tau_0}) = \mathbb{E}(U_0)$. Hence $\tau_0$ is optimal, and a stopping time $\tau$ is optimal exactly when $\mathbb{E}(Y_\tau) = \mathbb{E}(U_0)$.
2. (Criterion for optimality) For a stopping time $\tau$ the following three are equivalent.
   - (a) $\tau$ is optimal.
   - (b) $Y_\tau = U_\tau$ and $A_\tau = 0$.
   - (c) $Y_\tau = U_\tau$, and the stopped process $U_{\min\{\tau, 0\}}, \dots, U_{\min\{\tau, N\}}$ is a martingale.
3. (**The earliest and the latest**)
   - (i) $\tau^{\ast}$ is an optimal stopping time.
   - (ii) A stopping time $\tau$ is optimal exactly when $Y_\tau = U_\tau$ and $\tau(\omega) \le \tau^{\ast}(\omega)$ for all $\omega$.
   - (iii) If $\tau$ is optimal, then $\tau_0(\omega) \le \tau(\omega) \le \tau^{\ast}(\omega)$ for all $\omega$.
:::

## 직관

스넬 포락 $U_t$는 "지금부터 가장 잘 멈출 때 기대할 수 있는 보수"로 만든 수입니다. (1)은 그 뜻이 맞다는 것을 확인합니다. 멈추는 규칙은 많지만, 모두를 견줄 필요 없이 거꾸로 한 번 셈하면 가장 큰 값이 나옵니다.

값을 잃는 방법은 두 가지뿐입니다. 하나는 기다릴 값이 더 큰데 멈추는 것($Y_\tau < U_\tau$)이고, 다른 하나는 멈추는 값이 더 큰데 지나치는 것($A_\tau > 0$)입니다. (2)는 두 잘못을 어느 결과에서도 하지 않는 것이 곧 최적이라고 말합니다. 결과의 확률이 모두 양수라서, 한 결과에서만 잘못해도 기댓값이 줄어듭니다.

$U$와 $Y$가 처음 만나는 때는 멈추어도 잃지 않는 첫 순간이고, $\tau^{\ast}$는 지나치면 잃게 되는 첫 순간(없으면 마지막 시각)입니다. 그 사이에는 기다려도 잃지 않지만, 아무 때나 멈추어도 되는 것은 아닙니다. 그 순간에 $U_s = Y_s$이어야 합니다.

## 증명

:::idea
$\mathbb{E}(Y_\tau) \le \mathbb{E}(U_\tau) = \mathbb{E}(U_0) - \mathbb{E}(A_\tau) \le \mathbb{E}(U_0)$입니다. 두 부등호가 언제 등호가 되는지를 봅니다.
:::

:::hint
(1)의 (ii)에서는 $t \le s < \tau_t$인 동안 $A$가 변하지 않는다는 [[snell-envelope|스넬 포락]]의 (4)를 쓰세요.
:::

:::proof
[[finite-supermartingale|유한 시각의 상방 마팅게일과 두브 분해]]의 번호를 "상방의 (1)", [[snell-envelope|스넬 포락]]의 번호를 "포락의 (1)", [[optional-stopping-theorem|선택적 멈춤 정리]]의 번호를 "멈춤의 (1)"처럼 쓴다. 포락의 (1)의 (i)에 의해 $U_0, \dots, U_N$은 상방 마팅게일이고 $Y_s \le U_s$이며, 포락의 (4)에 의해 $A_s \ge 0$이다. 또 상방의 (3)에 의해 $A_s \le A_{s+1}$이다. 가장 작은 정수가 있다는 것은 [[well-ordering-principle|정렬 원리]]이다.

**1의 증명.** (i) $\sigma$에서 멈춘 과정을 $V_s = U_{\min\{\sigma, s\}}$로 쓰면 상방의 (4)의 (ii)에 의해 상방 마팅게일이다. $\sigma \ge t$이므로 $V_t = U_t$이고 $V_N = U_\sigma$이다. 상방의 (1)의 (ii)와 (2)의 (ii)에 의해
$$
\begin{aligned}
\mathbb{E}(Y_\sigma \mid Z_{\le t}) &\le \mathbb{E}(U_\sigma \mid Z_{\le t}) \\
&= \mathbb{E}(V_N \mid Z_{\le t}) \\
&\le V_t = U_t
\end{aligned}
$$
이다.

(ii) $s < t$이면 $E_s = \emptyset$, $t \le s \le N$이면 $E_s = \{U_s = Y_s\}$로 두자. $U_s - Y_s$가 시각 $s$까지로 정해지므로 [[finite-martingale|유한 시각의 마팅게일]]의 (1)의 (iv)에 의해 $E_s$도 그렇고, 멈춤의 (1)의 (iii)에 의해 $\tau_t$는 멈춤 시각이다. $t \le s < \tau_t(\omega)$이면 $Y_s(\omega) < U_s(\omega)$이므로 포락의 (4)에 의해 $A_{s+1}(\omega) = A_s(\omega)$이다. 따라서 $A_{\tau_t} = A_t$이고
$$
Y_{\tau_t} = U_{\tau_t} = M_{\tau_t} - A_t
$$
이다. $\tau_t$에서 멈춘 과정 $M_{\min\{\tau_t, s\}}$는 멈춤의 (2)에 의해 마팅게일이고, $\tau_t \ge t$이므로 시각 $t$의 값은 $M_t$, 시각 $N$의 값은 $M_{\tau_t}$이다. 상방의 (2)의 (ii)에 의해 $\mathbb{E}(M_{\tau_t} \mid Z_{\le t}) = M_t$이다. $A_t$는 시각 $t$까지로 정해지므로 상방의 (1)의 (i)과 (ii)에 의해
$$
\mathbb{E}(Y_{\tau_t} \mid Z_{\le t}) = M_t - A_t = U_t
$$
이다.

(iii) 모든 멈춤 시각은 $0$ 이상이다. (i)과 (ii)를 $t = 0$에 쓰고 기댓값을 취하면 상방의 (1)의 (iv)에 의해 $\mathbb{E}(Y_\sigma) \le \mathbb{E}(U_0) = \mathbb{E}(Y_{\tau_0})$이다. 그래서 $\mathbb{E}(Y_\sigma)$의 최댓값은 $\mathbb{E}(U_0)$이고 나머지 문장이 나온다.

**2의 증명.** $Y_\tau \le U_\tau$, $A_\tau \ge 0$과 상방의 (4)의 (i)에 의해
$$
\begin{aligned}
\mathbb{E}(Y_\tau) &\le \mathbb{E}(U_\tau) \\
&= \mathbb{E}(U_0) - \mathbb{E}(A_\tau) \\
&\le \mathbb{E}(U_0)
\end{aligned}
$$
이다. (1)의 (iii)에 의해 (가)는 두 부등식이 모두 등호라는 것과 같다. 곧 $\mathbb{E}(Y_\tau) = \mathbb{E}(U_\tau)$이고 $\mathbb{E}(A_\tau) = 0$이라는 것이다. 상방의 (1)의 (v)를 $Y_\tau \le U_\tau$와 $0 \le A_\tau$에 쓰면 이것은 (나)와 같다.

(나)이면 모든 $t$에서 $0 \le A_{\min\{\tau, t\}} \le A_\tau = 0$이므로 $U_{\min\{\tau, t\}} = M_{\min\{\tau, t\}}$이고, 멈춤의 (2)에 의해 이것은 마팅게일이다. 따라서 (다)이다. (다)이면 상방의 (2)의 (ii)에 의해 $\mathbb{E}(U_\tau) = \mathbb{E}(U_0)$이고, $Y_\tau = U_\tau$이므로 $\mathbb{E}(Y_\tau) = \mathbb{E}(U_0)$이 되어 (1)의 (iii)에 의해 (가)이다.

**3의 증명.** 먼저 $\tau^{\ast}$가 멈춤 시각임을 보인다. $0 \le s < N$이면 $E_s = \{A_{s+1} > 0\}$, $E_N = \emptyset$으로 둔다. $A_{s+1}$이 시각 $s$까지로 정해지므로 $E_s$도 그렇고, 멈춤의 (1)의 (iii)에 의해 $\tau^{\ast}$는 멈춤 시각이다.

다음으로 멈춤 시각 $\tau$와 $\omega \in \Omega$에 대하여 $A_\tau(\omega) = 0$인 것은 정확히 $\tau(\omega) \le \tau^{\ast}(\omega)$일 때임을 보인다. $\tau(\omega) \le \tau^{\ast}(\omega)$라 하자. $\tau(\omega) = 0$이면 $A_0 = 0$이다. $\tau(\omega) \ge 1$이면 $s = \tau(\omega) - 1$은 $s < N$이고 $s < \tau^{\ast}(\omega)$인 $0$ 이상의 정수이므로 $A_{s+1}(\omega) > 0$이 아니고, $A_{s+1}(\omega) \ge 0$이므로 $A_\tau(\omega) = 0$이다. 거꾸로 $\tau^{\ast}(\omega) < \tau(\omega)$이면 $s = \tau^{\ast}(\omega)$는 $N$보다 작으므로 $A_{s+1}(\omega) > 0$이고, [[prime-number]]의 (Z1)에 의해 $s + 1 \le \tau(\omega)$이므로 $A_\tau(\omega) \ge A_{s+1}(\omega) > 0$이다.

(ii) 방금 보인 것을 (2)의 (나)에 넣으면 나온다.

(i) (ii)에 의해 $Y_{\tau^{\ast}} = U_{\tau^{\ast}}$만 보이면 된다. $\omega$에서 $s = \tau^{\ast}(\omega)$라 하자. $s = N$이면 $Y_N = U_N$이다. $s < N$이면 $A_{s+1}(\omega) > 0$이고, 앞 문단을 $\tau^{\ast}$ 자신에 쓰면 $A_s(\omega) = 0$이다. 포락의 (4)에 의해 $U_s(\omega) = Y_s(\omega)$이다.

(iii) $\tau$가 최적이면 (2)의 (나)에 의해 $s = \tau(\omega)$에서 $U_s(\omega) = Y_s(\omega)$이므로 $\tau_0(\omega) \le \tau(\omega)$이다. 둘째 부등식은 (ii)이다.
:::

## 예시와 반례

:::example[두 번의 동전 던지기에서 멈추기]
공정한 동전을 두 번 던지고 결과를 차례로 봅니다. 보수는 $Y_0 = 2$, 첫째가 앞면이면 $Y_1 = 4$, 뒷면이면 $Y_1 = 0$입니다. $Y_2$는 첫째가 앞면일 때 둘째에 따라 $1$, $7$이고, 첫째가 뒷면일 때 $0$, $2$입니다.

거꾸로 셈하면 첫째가 앞면일 때 $U_1 = \max\{4, 4\} = 4$, 뒷면일 때 $U_1 = \max\{0, 1\} = 1$이고 $U_0 = \max\{2, \tfrac52\} = \tfrac52$입니다. 모든 평균 손실이 $0$이므로 $\tau^{\ast} = 2$입니다. $\tau_0$은 첫째가 앞면이면 $1$, 뒷면이면 $2$입니다. $\mathbb{E}(Y_{\tau_0}) = \tfrac12 \cdot 4 + \tfrac14(0 + 2) = \tfrac52$이고 $\mathbb{E}(Y_2) = \tfrac14(1 + 7 + 0 + 2) = \tfrac52$입니다. 가장 이른 것과 가장 늦은 것이 다르지만 값은 같습니다.
:::

:::counterexample[두 최적 멈춤 시각 사이에서 멈추기]
$N = 2$이고 보수가 상수 $Y_0 = 1$, $Y_1 = 0$, $Y_2 = 1$이라 합시다. 스넬 포락은 $1, 1, 1$이고 모든 $A_t$가 $0$이므로 $\tau_0 = 0$, $\tau^{\ast} = 2$입니다. $\tau = 1$은 그 사이에 있지만 보수가 $0$이라 최적이 아닙니다. (3)의 (ii)의 조건 $Y_\tau = U_\tau$가 깨집니다.
:::

:::counterexample[앞일을 보고 고른 가장 큰 보수]
$X$가 확률 $\tfrac12$로 $1$, $-1$이고 $N = 1$, $Z_0 = 0$, $Z_1 = X$, $Y_0 = 0$, $Y_1 = X$라 합시다. $Y_0, Y_1$은 마팅게일이므로 $U_0 = 0$이고 어느 멈춤 시각에서도 기댓값은 $0$입니다. 그러나 결과마다 큰 쪽을 고르면 $\mathbb{E}(\max\{Y_0, Y_1\}) = \tfrac12$입니다. 이 값은 $X$를 미리 알아야 얻으므로 멈춤 시각으로는 얻지 못합니다.
:::

## 확인 질문

:::check[보수가 마팅게일이면 어떤 멈춤 시각이 최적인가?]
모든 멈춤 시각입니다. 스넬 포락이 $Y$ 자신이고 두브 분해의 $A$가 모두 $0$이므로 $\tau_0 = 0$, $\tau^{\ast} = N$이며, 모든 멈춤 시각이 (3)의 (ii)의 조건을 만족합니다.
:::

:::check[보수의 열이 상방 마팅게일일 때와 하방 마팅게일일 때, 언제 멈추면 반드시 최적인가?]
상방 마팅게일이면 $U = Y$이므로 $\tau_0 = 0$, 곧 바로 멈추는 것이 최적입니다. 하방 마팅게일이면 $U_t = \mathbb{E}(Y_N \mid Z_{\le t})$가 마팅게일이므로 $A = 0$이고 $\tau^{\ast} = N$, 곧 끝까지 기다리는 것이 최적입니다. 둘 다 유일한 최적이라는 뜻은 아닙니다.
:::
