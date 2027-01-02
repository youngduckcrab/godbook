---
title: 독립과 곱측도
title_en: "Independence and Product Measures"
aliases: ["결합분포와 곱측도", "독립인 확률변수의 합의 분포", "얼려 놓고 적분하기", "joint law", "freezing lemma", "distribution of a sum of independent random variables", "product of probability measures on Rⁿ"]
kind: theorem
field: probability
msc: ["60A10", "28A35", "60E05"]
level: grad
summary: "두 가측함수가 독립인 것은 묶은 함수의 분포가 분포의 곱측도인 것과 같다는 것을 증명한다. 독립인 쪽을 먼저 적분하고 나머지를 대입하는 계산을 σ-대수의 모든 사건 위에서 보이고, 독립인 두 확률변수의 합의 분포함수와 분포가 주어진 유한 개의 독립인 확률변수를 얻는다."
requires: [law-of-a-random-variable, independence-of-sigma-algebras, product-measure, tonelli-fubini-theorem, monotone-convergence-theorem-for-integrals, integrable-function-for-a-measure, operations-on-measurable-functions, pi-lambda-theorem]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 5.2절 Theorem 5.13, Remark 5.14 (p.41–42), 3장 4절 Theorem 4.3 (p.89)"
    checked: original
    note: "Theorem 5.13 은 독립이 결합분포가 분포의 곱이라는 것과 같다는 정리이고 이 항목의 (1)과 같은 사실이다. Theorem 4.3 은 X 가 부분 σ-대수 𝓖 와 독립이고 Y 가 𝓖-가측일 때 g(X, Y) 의 𝓖 에 관한 조건부 기댓값을 y 마다 적분한 함수에 Y 를 대입해 얻는다는 정리이다. (2)는 그것을 조건부 기댓값을 쓰지 않고 𝓖 의 모든 사건 위의 적분의 등식으로 적은 것이다. 출처의 증명은 X 와 (Y, Z) 를 묶은 분포를 쓰고, 이 항목의 증명은 사건 하나를 고정해 곱측도의 유일성을 쓴다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Measure/Prod.lean:615; Probability/HasLawExists.lean:31"
    checked: original
    note: "곱측도의 유일성(:615)을 (1)과 (2)에서 쓴다. HasLawExists.lean:31 은 첨자가 몇 개이든 주어진 분포를 갖는 독립인 확률변수들이 있다는 정리이다. (4)는 그 가운데 실수 위의 확률 유한 개인 경우를 두 개의 곱을 되풀이해 만든다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
분포 $P_T$와 분포함수 $F_X$, $\mathscr{B}(\mathbb{R}^d)$는 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이고, 부분 σ-대수와 그 독립, $\sigma(X_1, \dots, X_k)$는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 곱 σ-대수 $\mathcal{S} \otimes \mathcal{S}'$과 곱측도는 [[product-measure|곱 σ-대수와 곱측도]]의 것이다. 아래에서 $(\Omega, \mathcal{F}, P)$는 확률공간, $(S, \mathcal{S})$와 $(S', \mathcal{S}')$은 가측공간이고, $T : \Omega \to S$와 $U : \Omega \to S'$은 가측이다.

**가측함수의 독립.** 모든 $B \in \mathcal{S}$, $C \in \mathcal{S}'$에서
$$
\begin{aligned}
&P(T \in B,\ U \in C) \\
&\quad = P(T \in B)\,P(U \in C)
\end{aligned}
$$
일 때 $T$와 $U$가 **독립**이라 한다. $\mathcal{G}$가 $\mathcal{F}$의 부분 σ-대수이고, 모든 $A \in \mathcal{G}$, $C \in \mathcal{S}'$에서 $P(A \cap \{U \in C\}) = P(A)\,P(U \in C)$이면 $U$가 $\mathcal{G}$와 **독립**이라 한다.

다음이 성립한다.

1. (독립과 결합분포)
   - (i) $\omega$에서의 값이 $(T(\omega), U(\omega))$인 함수 $(T, U) : \Omega \to S \times S'$은 $\mathcal{F}$와 $\mathcal{S} \otimes \mathcal{S}'$에 대하여 가측이다. $T$와 $U$가 독립인 것은 정확히 $(T, U)$의 분포가 $P_T \times P_U$일 때이다.
   - (ii) $X_1, \dots, X_k$, $Y_1, \dots, Y_m$이 확률변수이고 $T = (X_1, \dots, X_k) : \Omega \to \mathbb{R}^k$, $U = (Y_1, \dots, Y_m) : \Omega \to \mathbb{R}^m$이면, $T$와 $U$가 위의 뜻으로 독립인 것은 정확히 $\sigma(X_1, \dots, X_k)$와 $\sigma(Y_1, \dots, Y_m)$이 독립일 때이다. $U$가 $\mathcal{G}$와 독립인 것은 정확히 $\sigma(Y_1, \dots, Y_m)$과 $\mathcal{G}$가 독립일 때이다.
2. (독립인 쪽을 먼저 적분하기) $\mathcal{G}$가 $\mathcal{F}$의 부분 σ-대수이고, $T$는 $\mathcal{G}$와 $\mathcal{S}$에 대하여 가측이며, $U$는 $\mathcal{G}$와 독립이라 하자.
   - (i) $h : S \times S' \to [0, \infty]$가 $\mathcal{S} \otimes \mathcal{S}'$-가측이면, $g(s) = \int h(s, u)\,dP_U(u)$로 정한 $g : S \to [0, \infty]$는 $\mathcal{S}$-가측이고 모든 $A \in \mathcal{G}$에서
     $$
     \begin{aligned}
     &\int_A h(T, U)\,dP \\
     &\quad = \int_A g(T)\,dP
     \end{aligned}
     $$
     이다.
   - (ii) $h : S \times S' \to \mathbb{R}$가 $\mathcal{S} \otimes \mathcal{S}'$-가측이고 $h(T, U)$가 적분가능하다고 하자. $\int |h(s, u)|\,dP_U(u) < \infty$이면 $g(s) = \int h(s, u)\,dP_U(u)$, 그렇지 않으면 $g(s) = 0$으로 정한 $g : S \to \mathbb{R}$는 $\mathcal{S}$-가측이고, $g(T)$는 적분가능하며, 모든 $A \in \mathcal{G}$에서 (i)의 등식이 성립한다.
   - (iii) $T$와 $U$가 독립이면 $A = \Omega$에서 (i), (ii)가 성립한다. 곧 $\mathbb{E}(h(T, U)) = \int g\,dP_T$이다.
3. (합의 분포함수) $X$, $Y$가 독립인 확률변수이면 모든 실수 $z$에서
   $$
   F_{X+Y}(z) = \mathbb{E}\bigl(F_Y(z - X)\bigr)
   $$
   이다.
4. (유한 개의 분포를 묶기) $n$이 자연수이고 $\mu_1, \dots, \mu_n$이 $\mathscr{B}(\mathbb{R})$ 위의 측도로서 $\mu_i(\mathbb{R}) = 1$이라 하자. $\mathscr{B}(\mathbb{R}^n)$ 위의 측도 $\mu$로서, 모든 보렐 집합 $B_1, \dots, B_n$에서
   $$
   \begin{aligned}
   &\mu(\{x : \text{모든 } i \text{에서 } x_i \in B_i\}) \\
   &\quad = \mu_1(B_1) \cdots \mu_n(B_n)
   \end{aligned}
   $$
   인 것이 정확히 하나 있다. 확률공간 $(\mathbb{R}^n, \mathscr{B}(\mathbb{R}^n), \mu)$ 위에서 $x$에서의 값이 $x_i$인 확률변수 $n$개는 독립이고 $i$번째의 분포는 $\mu_i$이다. 확률변수 $X_1, \dots, X_n$이 독립이고 $X_i$의 분포가 $\mu_i$인 것은 정확히 $(X_1, \dots, X_n)$의 분포가 $\mu$일 때이다.
:::

:::english
Let $(\Omega, \mathcal{F}, P)$ be a probability space, $(S, \mathcal{S})$ and $(S', \mathcal{S}')$ measurable spaces, and $T : \Omega \to S$, $U : \Omega \to S'$ measurable. $T$ and $U$ are **independent** if $P(T \in B, U \in C) = P(T \in B)\,P(U \in C)$ for all $B \in \mathcal{S}$, $C \in \mathcal{S}'$. $U$ is **independent** of a sub-σ-algebra $\mathcal{G}$ if $P(A \cap \{U \in C\}) = P(A)\,P(U \in C)$ for all $A \in \mathcal{G}$, $C \in \mathcal{S}'$.

1. (i) The function $(T, U) : \Omega \to S \times S'$ is measurable with respect to $\mathcal{F}$ and $\mathcal{S} \otimes \mathcal{S}'$, and $T$ and $U$ are independent if and only if the law of $(T, U)$ is $P_T \times P_U$. (ii) For random variables, $T = (X_1, \dots, X_k)$ and $U = (Y_1, \dots, Y_m)$ are independent if and only if $\sigma(X_1, \dots, X_k)$ and $\sigma(Y_1, \dots, Y_m)$ are independent, and $U$ is independent of $\mathcal{G}$ if and only if $\sigma(Y_1, \dots, Y_m)$ and $\mathcal{G}$ are independent.
2. Let $T$ be measurable with respect to $\mathcal{G}$ and $\mathcal{S}$, and let $U$ be independent of $\mathcal{G}$. (i) If $h : S \times S' \to [0, \infty]$ is $\mathcal{S} \otimes \mathcal{S}'$-measurable, then $g(s) = \int h(s, u)\,dP_U(u)$ is $\mathcal{S}$-measurable and $\int_A h(T, U)\,dP = \int_A g(T)\,dP$ for all $A \in \mathcal{G}$. (ii) If $h : S \times S' \to \mathbb{R}$ is $\mathcal{S} \otimes \mathcal{S}'$-measurable and $h(T, U)$ is integrable, put $g(s) = \int h(s, u)\,dP_U(u)$ if $\int |h(s, u)|\,dP_U(u) < \infty$ and $g(s) = 0$ otherwise. Then $g$ is $\mathcal{S}$-measurable, $g(T)$ is integrable, and the equation in (i) holds for all $A \in \mathcal{G}$. (iii) If $T$ and $U$ are independent, (i) and (ii) hold with $A = \Omega$, so $\mathbb{E}(h(T, U)) = \int g\,dP_T$.
3. If $X$ and $Y$ are independent random variables, then $F_{X+Y}(z) = \mathbb{E}(F_Y(z - X))$ for all real $z$.
4. Let $\mu_1, \dots, \mu_n$ be measures on $\mathscr{B}(\mathbb{R})$ with $\mu_i(\mathbb{R}) = 1$. There is exactly one measure $\mu$ on $\mathscr{B}(\mathbb{R}^n)$ whose value on $\{x : x_i \in B_i \text{ for all } i\}$ is $\mu_1(B_1) \cdots \mu_n(B_n)$ for all Borel sets $B_1, \dots, B_n$. On $(\mathbb{R}^n, \mathscr{B}(\mathbb{R}^n), \mu)$ the $n$ coordinate random variables are independent and the $i$-th has law $\mu_i$. Random variables $X_1, \dots, X_n$ are independent with laws $\mu_1, \dots, \mu_n$ if and only if $(X_1, \dots, X_n)$ has law $\mu$.
:::

## 직관

두 사람이 서로 모르게 수를 하나씩 적었다고 합시다. 첫 사람의 수를 보고 나서 둘째 사람의 수에 대한 평균을 낸다 해도, 둘째 수의 분포는 조금도 바뀌지 않습니다. 그래서 첫 수를 $s$로 잠시 붙들어 놓고 둘째 수에 대해서만 평균을 낸 다음, $s$ 자리에 실제 첫 수를 넣어도 됩니다. (2)가 이 계산을 허락하는 정리입니다.

그 까닭은 (1)에 있습니다. 독립이라는 말은 묶은 점 $(T, U)$의 분포가 곱측도라는 말과 같습니다. 곱측도에 대한 적분은 한 변수씩 차례로 할 수 있으므로, 독립은 적분을 나누어 할 수 있다는 말이 됩니다.

## 증명

:::idea
직사각형에서의 값이 곱측도를 정하므로 (1)은 독립의 정의를 그대로 읽은 것이다. (2)는 사건 $A$를 고정하고 $A$ 안에서만 확률을 재는 측도에 같은 논법을 쓴 뒤 토넬리 정리를 쓴다. (3)과 (4)는 그 결과이다.
:::

:::hint
(2)에서 $D \in \mathcal{S} \otimes \mathcal{S}'$에 $P(A \cap \{(T, U) \in D\})$를 짝짓는 측도를 생각하라. 직사각형 $B \times C$에서의 값은 무엇인가?
:::

:::hint
(4)의 존재는 $n$에 관한 귀납법이다. $\mathbb{R}^{n-1} \times \mathbb{R}$ 위의 곱측도를 이어 붙이는 전단사로 옮기라.
:::

:::proof
**(1)** (i) 가측성은 [[product-measure|곱 σ-대수와 곱측도]]의 (3)이다. $(T, U)$의 분포의 직사각형 $B \times C$에서의 값은 $P(T \in B,\ U \in C)$이고 $(P_T \times P_U)(B \times C) = P(T \in B)\,P(U \in C)$이다. 그러므로 분포가 $P_T \times P_U$이면 독립이고, 독립이면 같은 항목의 (4)의 (ii)에 의해 분포가 $P_T \times P_U$이다.

(ii) $X_i$는 모두 $\sigma(X_1, \dots, X_k)$-가측이므로 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (5)의 (ii)를 이 σ-대수에 쓰면 모든 $B \in \mathscr{B}(\mathbb{R}^k)$에서 $\{T \in B\} \in \sigma(X_1, \dots, X_k)$이다. 따라서 σ-대수가 독립이면 $T$와 $U$가 독립이다. 거꾸로 $\{T \in R_a\}$($a \in \mathbb{R}^k$) 꼴의 사건 전체는 π-계이고, $\{X_i \le c\}$는 $i$번째 성분이 $c$이고 나머지가 $j$인 점 $a^{(j)}$에서 나온 $\{T \in R_{a^{(j)}}\}$의 $j \in \mathbb{N}$에 걸친 합집합이므로 이 π-계는 $\sigma(X_1, \dots, X_k)$를 생성한다. $U$ 쪽도 같으므로 $T$와 $U$가 독립이면 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (2)에 의해 두 σ-대수가 독립이다($\Omega$가 낀 경우는 $B = \mathbb{R}^k$이거나 $C = \mathbb{R}^m$인 경우이다). $\mathcal{G}$와의 독립도 $\mathcal{G}$ 자신을 π-계로 삼아 똑같이 증명한다.

**(2)** (i) [[tonelli-fubini-theorem|토넬리 정리와 푸비니 정리]]의 (1)에 의해 $g$는 가측이다($P_T \times P_U$에 쓴다). $A \in \mathcal{G}$를 정하고
$$
\begin{aligned}
\mu_A(B) &= P(A \cap \{T \in B\}), \\
\theta(D) &= P(A \cap \{(T, U) \in D\})
\end{aligned}
$$
로 두자($B \in \mathcal{S}$, $D \in \mathcal{S} \otimes \mathcal{S}'$). 역상은 서로소인 합집합을 지키므로 둘은 유한 측도이다. $A \cap \{T \in B\} \in \mathcal{G}$이고 $U$는 $\mathcal{G}$와 독립이므로
$$
\begin{aligned}
&\theta(B \times C) \\
&\quad = P(A \cap \{T \in B\})\,P(U \in C) \\
&\quad = \mu_A(B)\,P_U(C)
\end{aligned}
$$
이다. 따라서 $\theta = \mu_A \times P_U$이다.

이제 $\mathcal{S} \otimes \mathcal{S}'$-가측인 모든 $\varphi : S \times S' \to [0, \infty]$에서 $\int_A \varphi(T, U)\,dP = \int \varphi\,d\theta$이다. $\varphi = \chi_D$이면 두 쪽이 $\theta(D)$이고, 적분의 합과 실수배에 의해 $0$ 이상인 단순함수에서 성립하며, 표준 근사열 $s_j^{\varphi}$와 [[monotone-convergence-theorem-for-integrals|적분의 단조 수렴 정리]]의 (1)에 의해 모든 $\varphi$에서 성립한다. 같은 까닭으로 $\mathcal{S}$-가측인 $\varphi : S \to [0, \infty]$에서 $\int_A \varphi(T)\,dP = \int \varphi\,d\mu_A$이다. 토넬리 정리에 의해
$$
\begin{aligned}
&\int_A h(T, U)\,dP = \int h\,d(\mu_A \times P_U) \\
&\quad = \int g\,d\mu_A = \int_A g(T)\,dP
\end{aligned}
$$
이다.

(ii) $g_{\pm}(s) = \int h^{\pm}(s, u)\,dP_U(u)$, $N = \{s \in S : g_+(s) + g_-(s) = \infty\}$라 하자. $N \in \mathcal{S}$이고, $N$ 밖에서 $g = g_+ - g_-$, $N$에서 $g = 0$이므로 $g$는 가측인 실숫값 함수 $g_+\chi_{S - N}$과 $g_-\chi_{S - N}$의 차이다. (i)을 $h^{\pm}$에 쓰면 $\int_A g_{\pm}(T)\,dP = \int_A h^{\pm}(T, U)\,dP < \infty$이다. $A = \Omega$에서 더하면 $g_+(T) + g_-(T)$의 적분이 유한하므로 $P(T \in N) = 0$이고, 거의 확실히 $g(T)$는 두 실숫값 함수 $(g_{\pm}\chi_{S - N})(T)$의 차이다. [[integrable-function-for-a-measure|μ-적분가능한 함수와 그 적분]]의 (4)에 의해 $g(T)$는 적분가능하고
$$
\begin{aligned}
&\int_A g(T)\,dP \\
&\quad = \int_A g_+(T)\,dP - \int_A g_-(T)\,dP \\
&\quad = \int_A h(T, U)\,dP
\end{aligned}
$$
이다.

(iii) $\mathcal{G} = \{\{T \in B\} : B \in \mathcal{S}\}$는 부분 σ-대수이고 $T$는 $\mathcal{G}$와 $\mathcal{S}$에 대하여 가측이며, $T$와 $U$가 독립이라는 것은 $U$가 $\mathcal{G}$와 독립이라는 것이다. $\mathbb{E}(g(T)) = \int g\,dP_T$는 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (2)이다.

**(3)** $s + u \le z$이면 $h(s, u) = 1$, 아니면 $0$인 함수 $h : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$를 생각하자. 두 성분을 읽는 함수는 [[product-measure|곱 σ-대수와 곱측도]]의 (3)에 의해 가측이고 그 합도 가측이므로([[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (3)) $h$는 가측이다. $g(s) = P(Y \le z - s) = F_Y(z - s)$이므로 (2)의 (iii)에 의해
$$
\begin{aligned}
P(X + Y \le z) &= \mathbb{E}(h(X, Y)) \\
&= \mathbb{E}\bigl(F_Y(z - X)\bigr)
\end{aligned}
$$
이다.

**(4)** $B_1, \dots, B_n$으로 만든 집합을 상자라 하자. 상자 전체는 π-계이고 모든 $R_c$를 포함하므로 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (5)의 (i)에 의해 $\mathscr{B}(\mathbb{R}^n)$을 생성한다. $\mathbb{R}^n$도 상자이므로 두 측도 $\mu$, $\mu'$이 조건을 만족하면 전체의 측도가 둘 다 $1$이고 [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (3)에 의해 같다.

존재는 $n$에 관한 귀납법으로 보인다. $n = 1$이면 $x$에 $x_1$을 짝짓는 함수는 $\mathbb{R}^1$에서 $\mathbb{R}$로의 전단사이고 두 방향으로 연속이므로 $\mu_1$을 그대로 옮기면 된다. $n - 1$개일 때의 측도를 $\nu$라 하자. $\nu \times \mu_n$은 $\mathscr{B}(\mathbb{R}^{n-1}) \otimes \mathscr{B}(\mathbb{R})$ 위의 측도이다. $(a, t)$에 $(a_1, \dots, a_{n-1}, t)$를 짝짓는 전단사를 $c$라 하면 [[product-measure|곱 σ-대수와 곱측도]]의 (5)에 의해 $E \in \mathscr{B}(\mathbb{R}^n)$에서 $\mu(E) = (\nu \times \mu_n)(c^{-1}(E))$로 정할 수 있고, 이것은 측도이다. 상자 $E$의 $c^{-1}(E)$는 앞 $n - 1$개로 만든 상자와 $B_n$의 직사각형이므로 값은 $\mu_1(B_1) \cdots \mu_n(B_n)$이다.

$B_i$만 남기고 나머지를 $\mathbb{R}$로 두면 $i$번째 성분의 분포가 $\mu_i$임을 얻고, 그러면 상자의 등식이 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (3)의 (b)이므로 성분들은 독립이다. 마지막 문장도 같다. $(X_1, \dots, X_n)$의 분포의 상자에서의 값은 $P(X_1 \in B_1, \dots, X_n \in B_n)$이므로, 독립이고 분포가 $\mu_i$이면 유일성에 의해 그 분포가 $\mu$이고, 거꾸로는 방금 보인 것과 같다.
:::

## 예시와 반례

:::example[독립인 동전 두 개의 합의 분포함수]
$X$, $Y$가 독립이고 둘 다 $0$과 $1$을 확률 $1/2$씩으로 갖는다고 합시다. (3)에 의해
$$
\begin{aligned}
F_{X+Y}(1) &= \tfrac12 F_Y(1) + \tfrac12 F_Y(0) \\
&= \tfrac12 + \tfrac14 = \tfrac34
\end{aligned}
$$
입니다. 네 가지 결과 가운데 합이 $2$인 하나만 빠지므로 직접 세어도 $3/4$입니다.
:::

:::counterexample[독립이 아닐 때 한쪽만 먼저 적분하기]
$X$가 $0$과 $1$을 확률 $1/2$씩으로 갖고 $T = U = X$, $\mathcal{G} = \sigma(X)$라 합시다. $h(s, u) = s - u$이면 $h(T, U) = 0$입니다. 그런데 $g(s) = \int (s - u)\,dP_U(u) = s - \tfrac12$이므로 $A = \{X = 1\}$에서 $\int_A g(T)\,dP = \tfrac12 \cdot \tfrac12 = \tfrac14$입니다. $U$가 $\mathcal{G}$와 독립이 아니어서 (2)의 등식이 깨졌습니다. $(T, U)$의 분포도 $(0, 0)$과 $(1, 1)$에만 확률을 주므로 곱측도가 아닙니다.
:::

## 확인 질문

:::check[$U$가 $\mathcal{G}$와 독립인 적분가능한 확률변수이고 $T$가 $\mathcal{G}$-가측인 유계 확률변수이면 $\int_A TU\,dP$는 $A \in \mathcal{G}$에서 어떻게 되는가?]
$h(s, u) = su$로 둡니다. $|TU|$는 $|U|$의 상수배 이하이므로 적분가능하고, $g(s) = s\,\mathbb{E}(U)$입니다. (2)의 (ii)에 의해 $\int_A TU\,dP = \mathbb{E}(U) \int_A T\,dP$입니다.
:::

:::check[$X$와 $Y$가 독립이고 $F_Y$가 연속이면 $P(X + Y = z)$는 얼마인가?]
$0$입니다. $s + u = z$인 점에서 $1$, 그 밖에서 $0$인 $h$를 쓰면 $g(s) = P(Y = z - s)$이고, 분포함수가 연속이므로 모두 $0$입니다. 그래서 $X$가 어떤 확률변수이든 $X + Y$의 분포함수는 연속입니다.
:::
