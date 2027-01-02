---
title: 조건부 기댓값의 성질
title_en: "Properties of Conditional Expectation"
aliases: ["아는 것 꺼내기", "탑 성질", "조건부 기댓값의 국소성", "조건부 기댓값의 선형성", "taking out what is known", "tower property", "pull-out property", "iterated conditioning", "local property of conditional expectation"]
kind: theorem
field: probability
msc: ["60A10"]
level: grad
summary: "주어진 판에서 새로운 판을 만드는 규칙을 모은다. 선형성과 단조성, 절댓값의 기댓값이 줄어드는 것, 아는 확률변수를 밖으로 꺼내기, 두 번 조건을 붙이는 탑 성질, 독립인 정보를 더해도 바뀌지 않는 것, 한 사건 위에서 두 정보가 같으면 판도 같은 것을 증명한다. 판이 있다는 것을 새로 가정하지 않는다."
requires: [conditional-expectation-given-a-sigma-algebra, probability-space, independence-of-sigma-algebras, generated-sigma-algebra, expectation-of-independent-products, simple-function-approximation, linearity-of-the-measure-integral, dominated-convergence-theorem-for-integrals, monotone-convergence-theorem-for-integrals, markov-inequality-and-null-integral, rationals-are-countable, rationals-are-dense]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "3장 2.3절 Theorem 2.18 (p.83), Theorem 2.20, Corollaries 2.21–2.22 (p.84), Proposition 2.23 (p.84–85), Theorem 2.24 (p.85), Theorem 2.29 (p.86); 3장 4절 Theorem 4.1, Remark 4.2 (p.89); 4장 Lemma 8.7 (p.120)"
    checked: original
    note: "선형성, 단조성, 꺼내기, 탑 성질, 독립인 경우를 견주었다. 출처는 존재를 먼저 증명하고 기호 E[X | G] 로 적는다. 이 항목은 주어진 판에서 시작해 어느 함수가 어느 확률변수의 판인지를 적는다. Corollary 2.22 는 |E[X | G]| ≤ E[|X| | G] 이고, 이 항목의 (2)의 (iii)은 |X| 의 판을 쓰지 않는 꼴이다. Theorem 2.24 의 (i)은 꺼내는 확률변수, 남는 확률변수, 둘의 곱이 모두 적분가능하다고 가정한다. 이 항목의 (4)는 꺼내는 쪽의 적분가능성을 가정하지 않는다. (6)의 (ii)는 Lemma 8.7 에 해당한다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "2.3절 Theorem 2.3.3 (p.27)"
    checked: original
    note: "선형성, 꺼내기, 거듭 조건 붙이기, 독립의 네 성질을 증명 없이 적는다. 이 항목의 (1), (4), (5), (6)의 (i)과 견주었다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Function/ConditionalExpectation/PullOut.lean:148–152, MeasureTheory/Function/ConditionalExpectation/Basic.lean:342–347, Probability/ConditionalExpectation.lean:34–37"
    checked: original
    note: "꺼내기, 탑 성질, 독립인 경우의 가정을 견주었다. 꺼내기에서 라이브러리도 곱과 꺼내지 않는 쪽의 적분가능성만 가정한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
판과 (CE1), (CE2)는 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이고, 확률공간, 확률변수, 기댓값, 거의 확실히는 [[probability-space|확률공간과 확률변수]]의 것이다. 부분 σ-대수, $\sigma(X)$와 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이고, $\sigma(\mathcal{C})$는 [[generated-sigma-algebra|생성한 σ-대수]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $\mathcal{G}$, $\mathcal{G}'$, $\mathcal{H}$는 $\mathcal{F}$의 부분 σ-대수, $X$, $X_1$, $X_2$, $X'$은 적분가능한 확률변수이고, $Y$, $Y_1$, $Y_2$는 차례로 $X$, $X_1$, $X_2$의 $\mathcal{G}$-판이다.

다음이 성립한다.

1. (선형성) $a$, $b$가 실수이면 $aY_1 + bY_2$는 $aX_1 + bX_2$의 $\mathcal{G}$-판이다.
2. (단조성과 크기)
   - (i) 거의 확실히 $X_1 \le X_2$이면 거의 확실히 $Y_1 \le Y_2$이다.
   - (ii) $a$, $b$가 실수이고 거의 확실히 $a \le X \le b$이면 거의 확실히 $a \le Y \le b$이다. 한쪽 부등식만 있어도 그쪽이 성립한다.
   - (iii) 모든 $A \in \mathcal{G}$에서 $\mathbb{E}(|Y|; A) \le \mathbb{E}(|X|; A)$이다. 특히 $\mathbb{E}(|Y|) \le \mathbb{E}(|X|)$이고 $\mathbb{E}(|Y_1 - Y_2|) \le \mathbb{E}(|X_1 - X_2|)$이다.
3. (기댓값) $\mathbb{E}(Y) = \mathbb{E}(X)$이다.
4. (아는 것 꺼내기) $Z$가 $\mathcal{G}$-가측인 확률변수이고 $ZX$가 적분가능하면, $ZY$는 적분가능하고 $ZX$의 $\mathcal{G}$-판이다. 특히 $\mathbb{E}(ZY) = \mathbb{E}(ZX)$이다.
5. (탑 성질) $\mathcal{H} \subseteq \mathcal{G}$라 하자. 확률변수 $W$가 $X$의 $\mathcal{H}$-판인 것은 정확히 $W$가 $Y$의 $\mathcal{H}$-판일 때이다.
6. (독립)
   - (i) $\sigma(X)$와 $\mathcal{G}$가 독립이면 값이 $\mathbb{E}(X)$인 상수함수는 $X$의 $\mathcal{G}$-판이다.
   - (ii) $\mathcal{K}$가 $\mathcal{G} \subseteq \mathcal{K}$인 부분 σ-대수이고 $X$가 $\mathcal{K}$-가측이며 $\mathcal{K}$와 $\mathcal{H}$가 독립이라 하자. 그러면 $Y$는 $X$의 $\sigma(\mathcal{G} \cup \mathcal{H})$-판이다.
7. (국소성) $Y'$이 $X'$의 $\mathcal{G}'$-판이고 $D \in \mathcal{G} \cap \mathcal{G}'$이라 하자. 집합족 $\{A \cap D : A \in \mathcal{G}\}$와 $\{A \cap D : A \in \mathcal{G}'\}$이 같고, 거의 모든 $\omega \in D$에서 $X(\omega) = X'(\omega)$이면, 거의 모든 $\omega \in D$에서 $Y(\omega) = Y'(\omega)$이다.

(7)에서 거의 모든 $\omega \in D$라는 것은 확률이 $0$인 사건을 $D$에서 뺀 모든 점이라는 뜻이다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space, $\mathcal{G}$, $\mathcal{G}'$, $\mathcal{H}$ sub-σ-algebras of $\mathcal{F}$, $X$, $X_1$, $X_2$, $X'$ integrable random variables, and $Y$, $Y_1$, $Y_2$ $\mathcal{G}$-versions of $X$, $X_1$, $X_2$.

1. For real $a$, $b$, the function $aY_1 + bY_2$ is a $\mathcal{G}$-version of $aX_1 + bX_2$.
2. (i) If $X_1 \le X_2$ almost surely, then $Y_1 \le Y_2$ almost surely. (ii) If $a \le X \le b$ almost surely for real $a$, $b$, then $a \le Y \le b$ almost surely; each inequality can be used alone. (iii) $\mathbb{E}(|Y|; A) \le \mathbb{E}(|X|; A)$ for every $A \in \mathcal{G}$. In particular $\mathbb{E}(|Y|) \le \mathbb{E}(|X|)$ and $\mathbb{E}(|Y_1 - Y_2|) \le \mathbb{E}(|X_1 - X_2|)$.
3. $\mathbb{E}(Y) = \mathbb{E}(X)$.
4. If $Z$ is a $\mathcal{G}$-measurable random variable and $ZX$ is integrable, then $ZY$ is integrable and is a $\mathcal{G}$-version of $ZX$. In particular $\mathbb{E}(ZY) = \mathbb{E}(ZX)$.
5. Let $\mathcal{H} \subseteq \mathcal{G}$. A random variable $W$ is an $\mathcal{H}$-version of $X$ exactly when it is an $\mathcal{H}$-version of $Y$.
6. (i) If $\sigma(X)$ and $\mathcal{G}$ are independent, the constant function $\mathbb{E}(X)$ is a $\mathcal{G}$-version of $X$. (ii) Let $\mathcal{K}$ be a sub-σ-algebra with $\mathcal{G} \subseteq \mathcal{K}$ such that $X$ is $\mathcal{K}$-measurable and $\mathcal{K}$ and $\mathcal{H}$ are independent. Then $Y$ is a $\sigma(\mathcal{G} \cup \mathcal{H})$-version of $X$.
7. Let $Y'$ be a $\mathcal{G}'$-version of $X'$ and $D \in \mathcal{G} \cap \mathcal{G}'$. If the families $\{A \cap D : A \in \mathcal{G}\}$ and $\{A \cap D : A \in \mathcal{G}'\}$ coincide and $X = X'$ almost everywhere on $D$, then $Y = Y'$ almost everywhere on $D$.
:::

## 직관

조건부 기댓값은 지금 가진 정보로 하는 어림입니다. 이 항목의 규칙은 어림하는 사람이 상식으로 따를 만한 것들입니다.

- 이미 아는 수 $Z$는 어림할 것이 없으니 곱셈 밖으로 꺼냅니다.
- 많이 아는 사람의 어림을 적게 아는 사람이 다시 어림하면, 적게 아는 사람이 처음부터 어림한 것과 같습니다. 신문 기사를 읽은 친구의 이야기만 듣고 짐작하는 것과 같습니다. 이것이 탑 성질입니다.
- 문제와 상관없는 소식을 더 들어도 어림은 바뀌지 않습니다.
- 어떤 일 $D$가 일어난 것을 두 사람이 모두 알고, 그 경우에 두 사람이 가진 정보가 똑같다면 그 경우의 어림도 같습니다.

"상관없는 소식"의 뜻은 조심해야 합니다. 소식이 $X$ 하나와 독립인 것으로는 모자라고, $X$와 지금 가진 정보를 합친 것 전체와 독립이어야 합니다. 아래의 반례가 그 차이입니다.

증명에서는 판이 있다는 것을 새로 쓰지 않습니다. 예를 들어 $|X|$의 판이 주어지지 않았으므로 $|Y|$를 그것과 견주지 않고, (2)의 (iii)처럼 사건 위의 적분으로 견줍니다.

## 증명

:::idea
모두 (CE2)에 알맞은 사건을 넣는 계산이다. 부등식은 어긋나는 곳이 $\mathcal{G}$의 사건이라는 데서, 꺼내기는 지시함수에서 시작해 단순함수와 극한으로 넓히는 데서, 독립은 교집합 꼴의 사건에서 확인하는 데서 나온다.
:::

:::hint
(2)의 (iii)에서 $A$를 $Y \ge 0$인 부분과 $Y < 0$인 부분으로 나누라. 둘 다 $\mathcal{G}$의 원소이다.
:::

:::hint
(4)에서 $Z$가 유계가 아니면 $Z_k = Z\chi_{\{|Z| \le k\}}$로 잘라 (2)의 (iii)을 $Z_kX$와 $Z_kY$에 쓰라.
:::

:::proof
**(1)** $aY_1 + bY_2$는 $\mathcal{G}$-가측이고 적분가능하며, (CE2)는 [[linearity-of-the-measure-integral|적분의 선형성과 단조성]]의 (1)과 (2)이다.

**(2)** (i) $A = \{Y_1 > Y_2\}$는 $\mathcal{G}$의 원소이고
$$
\begin{aligned}
&\mathbb{E}(Y_1 - Y_2; A) \\
&\quad = \mathbb{E}(X_1 - X_2; A) \le 0
\end{aligned}
$$
이다. $(Y_1 - Y_2)\chi_A \ge 0$이고 $A$에서 양수이므로 [[markov-inequality-and-null-integral|마르코프 부등식과 적분이 0 인 함수]]의 (3)에 의해 $P(A) = 0$이다. (ii)는 값이 $a$인 상수함수와 $b$인 상수함수가 자신의 $\mathcal{G}$-판이라는 것과 (i)이다. (iii) $A^{+} = A \cap \{Y \ge 0\}$, $A^{-} = A \cap \{Y < 0\}$은 $\mathcal{G}$의 원소이고
$$
\begin{aligned}
\mathbb{E}(|Y|; A) &= \mathbb{E}(Y; A^{+}) - \mathbb{E}(Y; A^{-}) \\
&= \mathbb{E}(X; A^{+}) - \mathbb{E}(X; A^{-}) \\
&\le \mathbb{E}(|X|; A)
\end{aligned}
$$
이다. $A = \Omega$를 넣으면 둘째 문장의 앞쪽이고, 뒤쪽은 (1)에 의해 $Y_1 - Y_2$가 $X_1 - X_2$의 $\mathcal{G}$-판이라는 데서 나온다.

**(3)** (CE2)에 $A = \Omega$를 넣는다.

**(4)** $Z = \chi_E$($E \in \mathcal{G}$)이면 $A \in \mathcal{G}$에서
$$
\begin{aligned}
\mathbb{E}(\chi_EY; A) &= \mathbb{E}(Y; A \cap E) \\
&= \mathbb{E}(X; A \cap E) \\
&= \mathbb{E}(\chi_EX; A)
\end{aligned}
$$
이다. (1)에 의해 $\mathcal{G}$-단순함수 $Z$에서도 성립한다.

$|Z| \le c$라 하자. [[simple-function-approximation|단순함수와 단순함수로 근사하기]]의 (7)에 의해 $\mathcal{G}$-단순함수 $r_k^Z$는 점마다 $Z$로 수렴하고 $|r_k^Z| \le c$이다. $c|X|$와 $c|Y|$가 적분가능하므로 [[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]의 (1)에 의해, 모든 $A \in \mathcal{G}$에서 $\mathbb{E}(r_k^ZY; A) = \mathbb{E}(r_k^ZX; A)$의 두 쪽이 $\mathbb{E}(ZY; A)$와 $\mathbb{E}(ZX; A)$로 수렴한다.

일반의 $Z$에서는 자연수 $k$마다 $Z_k = Z\chi_{\{|Z| \le k\}}$로 둔다. $Z_k$는 유계이고 $\mathcal{G}$-가측이므로 $Z_kY$는 $Z_kX$의 $\mathcal{G}$-판이고, (2)의 (iii)에 의해
$$
\begin{aligned}
\mathbb{E}(|Z_kY|) &\le \mathbb{E}(|Z_kX|) \\
&\le \mathbb{E}(|ZX|) < \infty
\end{aligned}
$$
이다. $|Z_kY|$는 점마다 커지며 $|ZY|$로 수렴하므로 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 $ZY$는 적분가능하다. 이제 $|Z_kY| \le |ZY|$, $|Z_kX| \le |ZX|$이므로 지배 수렴 정리로 $\mathbb{E}(Z_kY; A) = \mathbb{E}(Z_kX; A)$에서 극한을 취한다. 둘째 문장은 (3)이다.

**(5)** $A \in \mathcal{H}$이면 $A \in \mathcal{G}$이므로 $\mathbb{E}(X; A) = \mathbb{E}(Y; A)$이다. 그러므로 $W$의 (CE2)는 $X$에 대한 것과 $Y$에 대한 것이 같은 등식이다.

**(6)** (i) $A \in \mathcal{G}$이면 $\chi_A$는 $\mathcal{G}$-가측이고 $X$는 $\sigma(X)$-가측이므로 [[expectation-of-independent-products|확률공간에서 독립과 곱의 기댓값]]의 (2)에 의해 $\mathbb{E}(X; A) = \mathbb{E}(X)\,P(A)$이다. 오른쪽은 상수함수의 $A$ 위의 적분이다.

(ii) $A \in \mathcal{G}$, $H \in \mathcal{H}$인 $A \cap H$ 꼴의 집합 전체는 π-계이고, $A = \Omega$이거나 $H = \Omega$인 것에 $\mathcal{G}$와 $\mathcal{H}$의 원소가 모두 있으므로 $\sigma(\mathcal{G} \cup \mathcal{H})$를 생성한다. $X\chi_A$와 $Y\chi_A$는 $\mathcal{K}$-가측이고 적분가능하므로 같은 정리에 의해
$$
\begin{aligned}
\mathbb{E}(Y; A \cap H) &= \mathbb{E}(Y; A)\,P(H) \\
&= \mathbb{E}(X; A)\,P(H) \\
&= \mathbb{E}(X; A \cap H)
\end{aligned}
$$
이다. $\Omega$도 이 꼴이므로 σ-대수에 대한 조건부 기댓값의 (2)에 의해 $Y$는 $X$의 판이다.

**(7)** $D$의 부분집합이 $\mathcal{G}$의 원소인 것은 정확히 $\mathcal{G}'$의 원소일 때이다. $D$의 부분집합 $B$가 $\mathcal{G}$의 원소이면 $B = B \cap D$는 가정에 의해 어떤 $A \in \mathcal{G}'$의 $A \cap D$와 같고, 이것은 $\mathcal{G}'$의 원소이기 때문이다. 거꾸로도 같다. $(r_k)$가 [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)의 열거이면 [[rationals-are-dense|유리수의 조밀성]]에 의해 $B = D \cap \{Y > Y'\}$은
$$
D \cap \{Y > r_k\} \cap \{Y' < r_k\}
$$
의 합집합이다. $D \cap \{Y > r_k\}$와 $D \cap \{Y' < r_k\}$는 방금 보인 것에 의해 두 σ-대수에 모두 들므로 $B \in \mathcal{G} \cap \mathcal{G}'$이다. 따라서
$$
\begin{aligned}
&\mathbb{E}(Y - Y'; B) \\
&\quad = \mathbb{E}(X; B) - \mathbb{E}(X'; B) = 0
\end{aligned}
$$
이고 $B$에서 $Y - Y' > 0$이므로 $P(B) = 0$이다. $D \cap \{Y < Y'\}$도 같다.
:::

## 예시와 반례

:::example[세 번 던지기에서 탑 성질 읽기]
공정한 동전을 세 번 던져 앞면의 수를 $X$라 하고, $\mathcal{G}$를 처음 두 번, $\mathcal{H}$를 처음 한 번의 결과로 정해지는 사건 전체라 합시다. 처음 두 번의 앞면의 수를 $S_2$, 첫 번의 앞면의 수를 $S_1$이라 하면 $Y = S_2 + \tfrac12$은 $X$의 $\mathcal{G}$-판이고 $W = S_1 + 1$은 $X$의 $\mathcal{H}$-판입니다. $Y$를 첫 번의 결과만 알고 다시 어림하면 $S_1 + \tfrac12 + \tfrac12$이 되어 $W$와 같습니다.
:::

:::counterexample[$X$와 독립인 정보를 더했는데 판이 바뀌는 경우]
공정한 동전 두 개의 결과를 $a, b \in \{0, 1\}$이라 하고, $a \ne b$이면 $X = 1$, $a = b$이면 $X = 0$이라 합시다. $\mathcal{G} = \sigma(a)$, $\mathcal{H} = \sigma(b)$로 둡니다. $X$는 $\mathcal{G}$와도 $\mathcal{H}$와도 독립이므로 상수 $1/2$이 $X$의 $\mathcal{G}$-판입니다. 그러나 $a$와 $b$를 모두 알면 $X$를 알게 되므로 $\sigma(\mathcal{G} \cup \mathcal{H})$-판은 $X$ 자신입니다. $X$와 $\mathcal{G}$를 함께 담은 $\mathcal{K}$는 $b$까지 정하므로 $\mathcal{H}$와 독립이 아닙니다.
:::

:::counterexample[$X$와 $Z$가 적분가능한 것만으로는 (4)를 쓸 수 없는 경우]
$\Omega = \mathbb{N}$, $P(\{n\}) = 2^{-n}$, $X(n) = Z(n) = (\sqrt{2})^n$이고 $\mathcal{G} = \mathscr{P}(\mathbb{N})$이라 합시다. $\mathbb{E}(X)$는 공비가 $1/\sqrt{2}$인 등비급수의 합이어서 유한합니다. 그러나 $ZX(n) = 2^n$이므로 $\mathbb{E}(ZX)$는 $1$을 끝없이 더한 것이고 $ZX$는 판을 말할 수 있는 적분가능한 확률변수가 아닙니다.
:::

## 확인 질문

:::check[$\mathcal{H} \subseteq \mathcal{G}$일 때 $X$의 $\mathcal{H}$-판을 $\mathcal{G}$로 다시 어림하면 무엇이 되는가?]
그대로입니다. $X$의 $\mathcal{H}$-판 $W$는 $\mathcal{H}$-가측이므로 $\mathcal{G}$-가측이고, 그래서 $W$ 자신이 $W$의 $\mathcal{G}$-판입니다. 어느 차례로 어림하든 적게 아는 쪽의 어림이 남습니다.
:::

:::check[(7)에서 $D$가 $\mathcal{G}$의 원소가 아니면 어떤 일이 생길 수 있는가?]
$D$ 위의 적분을 (CE2)에 넣을 수 없습니다. $\mathcal{G} = \mathcal{G}' = \{\emptyset, \Omega\}$이고 $X = \chi_D$, $X' = 1$이면 $D$에서 $X = X'$이고 두 σ-대수도 같습니다. 그러나 $0 < P(D) < 1$이면 판은 상수 $P(D)$와 $1$이어서 $D$의 모든 점에서 다릅니다.
:::
