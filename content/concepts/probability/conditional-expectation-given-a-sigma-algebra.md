---
title: σ-대수에 대한 조건부 기댓값
title_en: "Conditional Expectation Given a σ-Algebra"
aliases: ["조건부 기댓값의 판", "𝒢-판", "σ-대수가 주어졌을 때의 조건부 기댓값", "부분 평균", "conditional expectation given a sigma-algebra", "version of the conditional expectation", "partial averaging"]
kind: definition
field: probability
msc: ["60A10", "28A20"]
level: grad
summary: "부분 σ-대수의 모든 사건 위에서 기댓값이 같고 그 σ-대수에 가측인 확률변수를 조건부 기댓값의 판이라 한다. 판이 거의 확실히 하나뿐이라는 것, 교집합에 닫힌 생성 집합족에서 확인하는 법, 가산 분할의 식, σ-대수가 사건의 열로 생성되거나 σ-대수를 정렬할 수 있으면 판이 식으로 정해진다는 것을 증명한다."
requires: [probability-space, independence-of-sigma-algebras, generated-sigma-algebra, density-of-a-dominated-measure, energy-criterion-for-a-density, well-ordered-set, pi-lambda-theorem, operations-on-measurable-functions, termwise-integration-of-nonnegative-series, markov-inequality-and-null-integral, integrable-function-for-a-measure, linearity-of-the-measure-integral, dominated-convergence-theorem-for-integrals, discrete-probability-space, conditional-expectation, conditional-expectation-as-a-function]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "3장 2.2절 Remark 2.4, Definition 2.5, Remark 2.6 (p.81); 2.3절 Definition 2.15, Remark 2.16 (p.82), Lemma 2.19 (p.83–84), Theorem 2.20 (p.84); 3장 3절 Theorem 3.6 (p.88–89)"
    checked: original
    note: "출처는 제곱이 적분가능한 확률변수에서 L² 의 사영으로 정하고(p.82), 0 이상인 경우와 적분가능한 경우로 넓힌 뒤(p.83–84), 라돈–니코딤 정리로 다시 얻는다(p.88). 이 항목은 등식을 만족하는 함수 하나하나를 판이라 부르고, 존재는 (4)와 (5)의 가정 아래에서 진술한다. 사건 하나하나의 등식을 정의로 삼는 것은 출처의 Theorem 3.6 과 같다. 가산 분할의 식 (3)은 출처 Definition 2.5(p.81)와 같은 꼴이고, 확률이 0 인 조각에서 0 으로 두는 것도 출처 Remark 2.4 의 약속과 같다. 예시 '이름은 같지만 값이 다른 두 판'은 출처 Remark 2.6(p.81)과 같은 사실이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.3절 Definition 2.3.1 (p.25–26), Example 2.3.2 (p.26–27)"
    checked: original
    note: "정의의 두 조건을 견주었다. 출처는 적분가능하거나 0 이상인 확률변수에서 정하고, 존재는 증명하지 않는다고 적는다(p.26). 이 항목은 적분가능한 경우만 정한다. 예시 '주사위의 눈과 홀짝'은 출처 Example 2.3.2(p.26–27)와 같은 발상이다. 출처도 확률이 1/6 씩인 점 여섯 개를 조각으로 나누어 조각마다 평균을 잡는다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Function/ConditionalExpectation/Basic.lean:235–238, 257–269"
    checked: original
    note: "등식 setIntegral_condExp 와 유일성 ae_eq_condExp_of_forall_setIntegral_eq 의 진술을 견주었다. 라이브러리의 진술은 σ-유한인 측도와 바나흐 공간 값을 허락한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 확률변수, 기댓값, $\mathbb{E}(X; A)$, 거의 확실히는 [[probability-space|확률공간과 확률변수]]의 것이고, 부분 σ-대수와 $\sigma(Y)$는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이며, $\sigma(\mathcal{C})$는 [[generated-sigma-algebra|생성한 σ-대수]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $\mathcal{G}$는 $\mathcal{F}$의 부분 σ-대수, $X$는 적분가능한 확률변수이다.

**판.** 확률변수 $Y$가 다음 두 조건을 만족할 때 $Y$를 $\mathcal{G}$가 주어졌을 때 $X$의 **조건부 기댓값의 판**(version of the conditional expectation), 줄여서 $X$의 **$\mathcal{G}$-판**이라 한다.

- (CE1) $Y$는 $\mathcal{G}$-가측이고 적분가능하다.
- (CE2) 모든 $A \in \mathcal{G}$에서 $\mathbb{E}(Y; A) = \mathbb{E}(X; A)$이다.

$Y$가 $X$의 $\mathcal{G}$-판이라는 것을 "거의 확실히 $\mathbb{E}(X \mid \mathcal{G}) = Y$"로도 쓴다. $X = \chi_E$이면 $P(E \mid \mathcal{G}) = Y$로 쓴다. 이 기호는 판 $Y$가 주어졌을 때에만 쓴다.

다음이 성립한다.

1. (유일성)
   - (i) $Y$와 $Y'$이 $X$의 $\mathcal{G}$-판이면 거의 확실히 $Y = Y'$이다.
   - (ii) $Y$가 $X$의 $\mathcal{G}$-판이고 $\mathcal{G}$-가측인 확률변수 $Y'$이 거의 확실히 $Y$와 같으면 $Y'$도 $X$의 $\mathcal{G}$-판이다.
   - (iii) 거의 확실히 $X = X'$이면 $X$의 $\mathcal{G}$-판과 $X'$의 $\mathcal{G}$-판은 같은 것들이다.
   - (iv) (양 끝) $X$가 $\mathcal{G}$-가측이면 $X$는 자신의 $\mathcal{G}$-판이다. $\mathcal{G} = \{\emptyset, \Omega\}$이면 값이 $\mathbb{E}(X)$인 상수함수가 $X$의 단 하나의 $\mathcal{G}$-판이다.
2. (π-계에서 확인하기) $\mathcal{C}$가 [[pi-lambda-theorem|π-계]]이고 $\mathcal{G} = \sigma(\mathcal{C})$라 하자. (CE1)을 만족하는 $Y$가 $A = \Omega$와 모든 $A \in \mathcal{C}$에서 $\mathbb{E}(Y; A) = \mathbb{E}(X; A)$이면 $Y$는 $X$의 $\mathcal{G}$-판이다.
3. (가산 분할) $(D_k)$가 서로소인 사건의 열이고 합집합이 $\Omega$이며 $\mathcal{G} = \sigma(\{D_k : k \in \mathbb{N}\})$이라 하자. $P(D_k) > 0$이면 $c_k = \mathbb{E}(X; D_k)/P(D_k)$, $P(D_k) = 0$이면 $c_k = 0$으로 두면, $D_k$에서 값이 $c_k$인 함수는 $X$의 $\mathcal{G}$-판이다.
4. (열로 생성된 σ-대수의 정해진 판) $C = (C_k)$가 $\mathcal{F}$의 원소의 열이고 $\mathcal{G} = \sigma(\{C_k : k \in \mathbb{N}\})$이라 하자. $X \ge 0$이면 자연수 $k$마다 $g_k = \min\{X, k\} - \min\{X, k - 1\}$로 두고, $B$에서의 값이 $\mathbb{E}(g_k; B)$인 측도에 대하여 $(C_k)$가 주는 [[density-of-a-dominated-measure|열로 생성된 σ-대수 위의 밀도]]를 $h_k$라 한다. $\sum_{k=1}^{\infty} h_k(\omega)$가 유한하면 그 합을, $\infty$이면 $0$을 $\mathbb{E}_C(X)(\omega)$로 정한다. 일반의 $X$에서는 $\mathbb{E}_C(X) = \mathbb{E}_C(X^{+}) - \mathbb{E}_C(X^{-})$로 정한다. 그러면 $\mathbb{E}_C(X)$는 $P$, $C$, $X$만으로 정해지는 $X$의 $\mathcal{G}$-판이고 다음이 성립한다.
   - (i) $0 \le X$이면 모든 점에서 $0 \le \mathbb{E}_C(X)$이고, $0 \le X \le 1$이면 모든 점에서 $0 \le \mathbb{E}_C(X) \le 1$이다.
   - (ii) 적분가능한 확률변수의 열 $(X_i)$에서 $i$번째 항이 $\mathbb{E}_C(X_i)$인 확률변수열이 정해진다. 자연수 $n$마다 $\mathcal{F}$의 원소의 열 $C^{(n)}$을 주는 함수가 있으면 $n$번째 항이 $\mathbb{E}_{C^{(n)}}(X)$인 확률변수열이 정해진다.
5. (정렬할 수 있는 σ-대수) $\mathcal{G}$를 [[well-ordered-set|정렬할 수 있으면]] 적분가능한 모든 확률변수에 $\mathcal{G}$-판이 있다. $\mathcal{G}$의 정렬 순서 하나를 정하면 적분가능한 확률변수마다 $\mathcal{G}$-판 하나가 정해진다.
6. (이산 확률공간) $(\Omega, m)$이 [[discrete-probability-space|이산 확률공간]]이고 $\mathcal{F} = \mathscr{P}(\Omega)$, $P$가 그 확률이며 $V$가 집합, $Y : \Omega \to V$가 함수라 하자. $\mathcal{G}_Y$를 $S \subseteq V$인 $\{Y \in S\}$ 꼴의 집합 전체라 하면 $\mathcal{G}_Y$는 σ-대수이고, [[conditional-expectation-as-a-function|함수로서의 조건부 기댓값]]의 $\mathbb{E}(X \mid Y)$는 $X$의 $\mathcal{G}_Y$-판이다. $V = \mathbb{R}$이면 그것은 $X$의 $\sigma(Y)$-판이기도 하다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space, $\mathcal{G}$ a sub-σ-algebra of $\mathcal{F}$ and $X$ an integrable random variable. A random variable $Y$ is a **version of the conditional expectation** of $X$ given $\mathcal{G}$, for short a **$\mathcal{G}$-version** of $X$, if (CE1) $Y$ is $\mathcal{G}$-measurable and integrable and (CE2) $\mathbb{E}(Y; A) = \mathbb{E}(X; A)$ for all $A \in \mathcal{G}$. We also write $\mathbb{E}(X \mid \mathcal{G}) = Y$ almost surely, and $P(E \mid \mathcal{G}) = Y$ if $X = \chi_E$; this notation is used only when a version $Y$ is given.

1. (i) Two $\mathcal{G}$-versions of $X$ are almost surely equal. (ii) A $\mathcal{G}$-measurable random variable almost surely equal to a $\mathcal{G}$-version of $X$ is a $\mathcal{G}$-version of $X$. (iii) If $X = X'$ almost surely, then $X$ and $X'$ have the same $\mathcal{G}$-versions. (iv) If $X$ is $\mathcal{G}$-measurable, then $X$ is a $\mathcal{G}$-version of itself. If $\mathcal{G} = \{\emptyset, \Omega\}$, the constant function $\mathbb{E}(X)$ is the only $\mathcal{G}$-version of $X$.
2. Let $\mathcal{C}$ be a π-system with $\mathcal{G} = \sigma(\mathcal{C})$. If $Y$ satisfies (CE1) and $\mathbb{E}(Y; A) = \mathbb{E}(X; A)$ for $A = \Omega$ and all $A \in \mathcal{C}$, then $Y$ is a $\mathcal{G}$-version of $X$.
3. Let $(D_k)$ be a sequence of pairwise disjoint events with union $\Omega$ and $\mathcal{G} = \sigma(\{D_k : k \in \mathbb{N}\})$. Put $c_k = \mathbb{E}(X; D_k)/P(D_k)$ if $P(D_k) > 0$ and $c_k = 0$ otherwise. The function with value $c_k$ on $D_k$ is a $\mathcal{G}$-version of $X$.
4. Let $C = (C_k)$ be a sequence in $\mathcal{F}$ and $\mathcal{G} = \sigma(\{C_k : k \in \mathbb{N}\})$. For $X \ge 0$ put $g_k = \min\{X, k\} - \min\{X, k - 1\}$, let $h_k$ be the density given by $(C_k)$ of the measure $B \to \mathbb{E}(g_k; B)$, and let $\mathbb{E}_C(X)$ be $\sum_{k=1}^{\infty} h_k$ where this sum is finite and $0$ elsewhere. For general $X$ put $\mathbb{E}_C(X) = \mathbb{E}_C(X^{+}) - \mathbb{E}_C(X^{-})$. Then $\mathbb{E}_C(X)$ is a $\mathcal{G}$-version of $X$ determined by $P$, $C$ and $X$ alone, and: (i) if $0 \le X$, then $0 \le \mathbb{E}_C(X)$ everywhere, and if $0 \le X \le 1$, then $0 \le \mathbb{E}_C(X) \le 1$ everywhere; (ii) a sequence $(X_i)$ of integrable random variables determines the sequence $(\mathbb{E}_C(X_i))$, and a function assigning to each $n$ a sequence $C^{(n)}$ in $\mathcal{F}$ determines the sequence $(\mathbb{E}_{C^{(n)}}(X))$.
5. If $\mathcal{G}$ can be well-ordered, every integrable random variable has a $\mathcal{G}$-version; a fixed well-order of $\mathcal{G}$ determines one for each integrable random variable.
6. Let $(\Omega, m)$ be a discrete probability space with $\mathcal{F} = \mathscr{P}(\Omega)$ and its probability $P$, and let $Y : \Omega \to V$ be a function into a set $V$. The sets $\{Y \in S\}$, $S \subseteq V$, form a σ-algebra $\mathcal{G}_Y$, and the conditional expectation $\mathbb{E}(X \mid Y)$ as a function is a $\mathcal{G}_Y$-version of $X$. If $V = \mathbb{R}$, it is also a $\sigma(Y)$-version of $X$.
:::

## 직관

부분 σ-대수 $\mathcal{G}$는 지금 답할 수 있는 물음의 목록입니다. $X$의 값은 몰라도 $\mathcal{G}$의 사건이 일어났는지는 압니다. 이 정보만으로 $X$를 어림하는 함수 $Y$를 만든다면 두 가지를 바라게 됩니다. $Y$는 아는 정보로 계산할 수 있어야 하고(CE1), 답할 수 있는 어떤 물음으로 경우를 가려도 그 경우에서 $Y$의 평균이 $X$의 평균과 맞아야 합니다(CE2).

해상도가 낮은 사진을 떠올리면 좋습니다. 원래 사진 $X$의 작은 점들을 네모난 칸으로 묶고 칸마다 평균 밝기를 칠하면 $Y$가 됩니다. 칸 안의 무늬는 사라지지만 칸 몇 개를 합친 부분의 밝기의 합은 원래 사진과 같습니다. (3)이 바로 이 그림입니다.

앞 강의의 "이산 확률"에서는 $P(Y = v) > 0$인 $v$마다 나누기를 했습니다. 일반 확률공간에서는 칸마다 확률이 $0$일 수 있어 나누기로 정할 수 없습니다. 그래서 값을 식으로 정하는 대신 만족할 등식으로 정합니다. 이 등식을 만족하는 함수는 확률이 $0$인 사건을 빼면 하나뿐이지만, 그런 함수 하나하나를 구별해 **판**이라 부릅니다. 등식을 만족하는 함수가 있다는 것은 따로 보일 일이고, (3)–(5)가 그것을 맡습니다.

## 증명

:::idea
유일성은 두 판 가운데 한쪽이 더 큰 곳이 $\mathcal{G}$의 사건이라는 데서 나온다. 존재는 값이 $0$과 $1$ 사이인 확률변수에서는 앞의 밀도 정리이고, $0$ 이상인 확률변수는 높이 $1$인 층으로 잘라 층마다 밀도를 구해 더한다.
:::

:::hint
$0$ 이상인 $X$에서 $k$번째 층 $g_k = \min\{X, k\} - \min\{X, k - 1\}$의 값은 어디에 드는가? 모든 층을 더하면 무엇인가?
:::

:::proof
**(1)** (i) $A = \{Y > Y'\}$는 $\mathcal{G}$의 원소이므로 $\mathbb{E}(Y - Y'; A) = 0$이다. $(Y - Y')\chi_A$는 $0$ 이상이고 $A$에서 양수이므로 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 $P(A) = 0$이다. $\{Y' > Y\}$도 같다.

(ii)와 (iii)은 거의 확실히 같은 두 확률변수의 적분이 모든 사건 위에서 같다는 것이다([[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (7)).

(iv) 첫 문장은 정의이다. $\mathcal{G} = \{\emptyset, \Omega\}$이면 $\mathcal{G}$-가측함수는 상수함수뿐이고, 값이 $a$인 상수함수가 (CE2)를 만족하는 것은 정확히 $a = \mathbb{E}(X)$일 때이다.

**(2)** 사건 $B$에 대하여
$$
\begin{aligned}
\mu_1(B) &= \mathbb{E}(Y^{+} + X^{-}; B), \\
\mu_2(B) &= \mathbb{E}(X^{+} + Y^{-}; B)
\end{aligned}
$$
로 두자. [[termwise-integration-of-nonnegative-series|0 이상인 함수항 급수의 항별 적분]]의 (2)에 의해 둘은 $(\Omega, \mathcal{F})$ 위의 유한 측도이고, $\mu_1(B) = \mu_2(B)$인 것은 정확히 $\mathbb{E}(Y; B) = \mathbb{E}(X; B)$일 때이다. 가정에 의해 둘은 $\Omega$와 $\mathcal{C}$의 원소에서 같으므로 π-λ 정리와 유한 측도의 유일성의 (3)에 의해 $\sigma(\mathcal{C}) = \mathcal{G}$의 원소에서 같다.

**(3)** 함수를 $Y$라 하자. 모든 실수 $c$에서 $\{Y \le c\}$는 $c_k \le c$인 $D_k$들의 합집합이므로 $Y$는 $\mathcal{G}$-가측이다. 항별 적분에 의해
$$
\begin{aligned}
\mathbb{E}(|Y|) &= \sum_{k=1}^{\infty} |c_k|\,P(D_k) \\
&\le \sum_{k=1}^{\infty} \mathbb{E}(|X|; D_k) = \mathbb{E}(|X|)
\end{aligned}
$$
이므로 (CE1)이 성립한다. $P(D_k) = 0$이면 $\mathbb{E}(X; D_k) = 0$이므로 모든 $k$에서 $\mathbb{E}(Y; D_k) = c_k\,P(D_k) = \mathbb{E}(X; D_k)$이다. $n$까지 더하면 $D_1 \cup \dots \cup D_n$에서도 두 적분이 같다. $n$을 키우면 $|X|$와 $|Y|$가 적분가능하므로 [[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]의 (1)에 의해 $\mathbb{E}(Y) = \mathbb{E}(X)$이다. $\emptyset$과 모든 $D_k$로 된 집합족은 π-계이고 $\mathcal{G}$를 생성하므로 (2)로 끝난다.

**(4)** 먼저 $X \ge 0$이라 하자. $0 \le g_k \le 1$이고, $\sum_{k=1}^{n} g_k = \min\{X, n\}$이므로 모든 점에서 $\sum_{k=1}^{\infty} g_k = X$이다. $B$에서의 값이 $\nu_k(B) = \mathbb{E}(g_k; B)$인 $\nu_k$는 측도이고 $\nu_k(B) \le P(B)$이므로 $h_k$가 정해진다. 열로 생성된 σ-대수 위의 밀도의 (4)에 의해 $(h_k)$는 확률변수열이다. 모든 $A \in \mathcal{G}$에서
$$
\begin{aligned}
&\mathbb{E}\Bigl(\sum_{k=1}^{\infty} h_k; A\Bigr) = \sum_{k=1}^{\infty} \mathbb{E}(h_k; A) \\
&\quad = \sum_{k=1}^{\infty} \mathbb{E}(g_k; A) = \mathbb{E}(X; A)
\end{aligned}
$$
이다. 첫째와 셋째 등호는 항별 적분의 (1)이고 둘째 등호는 밀도의 등식이다. $A = \Omega$이면 이 값은 유한하다. 따라서 $\mathbb{E}_C(X)$는 μ-적분가능한 함수와 그 적분의 (8)에 의해 적분가능하고 모든 $A$ 위의 적분이 그대로이며, 부분합이 $\mathcal{G}$-가측이므로 [[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (4)의 (iii)에 의해 $\mathcal{G}$-가측이다. 일반의 $X$에서 $\mathbb{E}_C(X^{+}) - \mathbb{E}_C(X^{-})$는 [[linearity-of-the-measure-integral|적분의 선형성과 단조성]]의 (2)에 의해 $\mathcal{G}$-판이다. $X \ge 0$이면 $X^{-} = 0$이고, $0$의 층은 모두 $0$이므로 그 밀도도 $0$이어서 두 정의가 맞는다.

(i) $h_k \ge 0$이므로 앞의 문장이 성립한다. $0 \le X \le 1$이면 $g_1 = X$이고 $k \ge 2$에서 $g_k = 0$이다. 측도 $0$의 밀도는 모든 점에서 $0$이므로 $\mathbb{E}_C(X) = h_1$이고 그 값은 $0$과 $1$ 사이이다.

(ii) $\mathbb{E}_C(X)$는 $P$, $C$, $X$의 식으로 정해지므로, $i$나 $n$마다 그 식의 값을 항으로 하는 열이 정해진다. 항마다 따로 고르는 것이 없다.

**(5)** $\mathcal{G}$의 정렬 순서를 하나 정하고, (4)의 증명에서 $(C_k)$가 주는 $\nu_k$의 밀도 대신 [[energy-criterion-for-a-density|밀도가 있을 조건과 에너지의 상한]]의 (4)가 주는 밀도를 쓴다. 그 밀도도 $0$ 이상 $1$ 이하이고 $\nu_k$마다 하나로 정해지므로 나머지는 같다.

**(6)** $\{Y \in S\}$의 여집합은 $\{Y \in V - S\}$이다. $B \in \mathcal{G}_Y$이면 $B = \{Y \in Y(B)\}$이므로, $\mathcal{G}_Y$의 원소의 열 $(B_n)$의 합집합은 $S = \bigcup_{n=1}^{\infty} Y(B_n)$으로 정한 $\{Y \in S\}$이다. 따라서 $\mathcal{G}_Y$는 σ-대수이다. $W = \mathbb{E}(X \mid Y)$라 하자. $W$는 $Y$의 함수이므로 $\mathcal{G}_Y$-가측이고, 함수로서의 조건부 기댓값의 (1)의 (i)에 의해 기댓값이 있다. 확률공간과 확률변수의 (2)에 의해 이 말은 적분가능하다는 것과 같고 두 기댓값의 값도 같다. $A = \{Y \in S\}$이면 $\chi_A$는 $Y$의 함수이므로 그 항목의 (3)에 의해
$$
\mathbb{E}(X\chi_A) = \mathbb{E}(W\chi_A)
$$
이다. 이것이 (CE2)이다.

$V = \mathbb{R}$이라 하자. $\sigma(Y) \subseteq \mathcal{G}_Y$이므로 $W$가 $\sigma(Y)$-가측임을 보이면 된다. 자연수 $n$마다 $P(Y = v) > 1/n$인 실수 $v$는 $n$개보다 적다. 그런 $v$에서 $\{Y = v\}$ 위의 값이 [[conditional-expectation|조건부 기댓값]] $\mathbb{E}(X \mid Y = v)$이고 그 밖에서 $0$인 함수를 $W_n$이라 하면, $\{Y = v\} \in \sigma(Y)$이므로 $W_n$은 $\sigma(Y)$-가측이다. $P(Y = Y(\omega)) > 0$이면 충분히 큰 $n$에서 $W_n(\omega) = W(\omega)$이고, 아니면 모든 $n$에서 둘 다 $0$이다. 점별 극한 $W$도 $\sigma(Y)$-가측이다.
:::

## 예시와 반례

:::example[주사위의 눈과 홀짝]
$\Omega = \{1, \dots, 6\}$의 각 점에 확률 $1/6$을 주고 $X(\omega) = \omega$, $D_1 = \{1, 3, 5\}$, $D_2 = \{2, 4, 6\}$이라 합시다(나머지 $D_k$는 $\emptyset$입니다). (3)의 식으로 $c_1 = (9/6)/(1/2) = 3$, $c_2 = (12/6)/(1/2) = 4$입니다. 홀짝만 아는 사람의 어림은 홀수이면 $3$, 짝수이면 $4$입니다.
:::

:::example[이름은 같지만 값이 다른 두 판]
앞의 예에 확률이 $0$인 점 $7$을 더하고 $D_3 = \{7\}$이라 합시다. $D_1$에서 $3$, $D_2$에서 $4$이고 $7$에서 아무 실수인 함수는 모두 $X$의 $\mathcal{G}$-판입니다. (3)의 식은 그 가운데 $7$에서 $0$인 것을 줍니다.
:::

:::counterexample[모든 점의 평균만 맞아서는 모자란 경우]
앞의 주사위에서 값이 늘 $7/2$인 상수함수는 $\mathcal{G}$-가측이고 기댓값도 $\mathbb{E}(X)$와 같습니다. 그러나 $A = D_1$에서 $\mathbb{E}(Y; D_1) = 7/4$이고 $\mathbb{E}(X; D_1) = 3/2$입니다. (CE2)는 $\mathcal{G}$의 모든 사건에서 요구해야 합니다.
:::

:::counterexample[(2)에서 𝒞가 π-계가 아니면 모자란 경우]
$\Omega = \{1, 2, 3, 4\}$의 각 점에 확률 $1/4$을 주고 $\mathcal{C} = \{\{1, 2\}, \{1, 3\}\}$이라 합시다. $\mathcal{C}$는 모든 부분집합을 생성합니다. $X$의 값이 차례로 $1, 0, 0, 1$이고 $Y$의 값이 $0, 1, 1, 0$이면 $\Omega$, $\{1, 2\}$, $\{1, 3\}$에서 적분이 모두 같습니다. 그러나 $\{1\}$에서는 $1/4$과 $0$으로 다릅니다.
:::

## 확인 질문

:::check[$X$ 자신이 $\mathcal{G}$-가측이 아닐 때에도 $X$가 (CE2)를 만족하는데 왜 $X$를 판이라 하지 않는가?]
(CE1)을 어기기 때문입니다. $X$를 계산하는 데 $\mathcal{G}$의 정보로는 모자랄 수 있습니다. 두 조건은 서로 반대쪽으로 당깁니다. (CE1)만 있으면 아무 상수나 되고, (CE2)만 있으면 $X$ 자신도 됩니다.
:::

:::check[(4)의 판 $\mathbb{E}_C(X)$는 $\mathcal{G}$만으로 정해지는가?]
아닙니다. 같은 $\mathcal{G}$를 생성하는 다른 열을 쓰면 확률이 $0$인 사건에서 값이 달라질 수 있습니다. 그래서 기호에 열 $C$를 적었습니다. (1)에 의해 거의 확실히는 같습니다.
:::
