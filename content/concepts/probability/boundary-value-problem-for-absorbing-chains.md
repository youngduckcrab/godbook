---
title: 흡수 연쇄의 경계값 문제
title_en: Boundary Value Problem for Absorbing Chains
aliases: [경계값 문제, 집합 밖의 일차연립방정식, 공정한 놀이, Pf = f, boundary value problem, harmonic function for an absorbing chain, fair game]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: 집합 A 의 값과 밖의 상태마다의 몫을 주었을 때, 밖의 상태에서 한 단계 평균의 식을 만족하는 함수가 하나뿐이고 근본 행렬로 쓰인다는 것을 증명한다. 그 해는 도달한 상태의 함수의 기댓값이나 도달 시각의 기댓값이고, 흡수 연쇄에서 한 단계 평균과 같은 함수는 흡수 상태의 값으로 정해진다.
requires: [set, set-operations, function, injective-surjective-bijective, finite-set, increasing-listing-of-finite-set, real-number-arithmetic, sum-over-a-finite-set, matrix, matrix-product, stochastic-matrix, accessible-states, discrete-probability-space, random-variable-and-its-distribution, expectation, transition-matrix-outside-a-set, fundamental-matrix-of-a-set, first-hitting-path-space, first-step-equations, absorbing-chain, absorption-is-certain, expected-time-to-absorption, absorption-probabilities]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.2절 연습문제 17 (p.425), 연습문제 24 (p.427), 연습문제 26 (p.427), 연습문제 27 (p.428), 연습문제 31–33 (p.431); 11.3절 Theorem 11.8 (p.435), 연습문제 31 (p.447)
    checked: original
    note: "출처 연습문제 27(p.428)은 흡수 연쇄의 상태공간 S 위의 함수 f 가 f(i) = Σ_{j∈S} p_ij f(j), 곧 f = Pf 이면 f 를 P 에 대한 harmonic function 이라 부르고, 그 상태에서의 재산을 f(i) 로 두는 놀이가 한 단계 뒤의 기대 재산이 그대로인 공정한 놀이라고 설명한다. 그리고 (a) f = P^n f, (b) n → ∞ 의 극한 P^∞ = lim P^n 으로 f = P^∞ f, (c) 일시 상태 i 에서 출발할 때 기대되는 마지막 재산 Σ_k b_ik f(k) 가 f(i) 와 같다는 것('a fair game on a finite state space remains fair to the end')을 보이게 한다. 이 항목의 (4)는 그 (c)를 진술하는데, 극한 P^∞ 대신 (1)의 해가 하나뿐이라는 것으로 증명한다. 이 항목은 이런 f 에 이름을 붙이지 않는다. (1)과 같은 꼴의 식은 출처의 연습문제 24(p.427)에서 w_x = p w_{x+1} + q w_{x−1}, w_0 = 0, w_T = 1 로, 연습문제 26(p.427)의 힌트에서 f(0) = f(n) = 0, f(x) = (1/2)f(x − 1) + (1/2)f(x + 1) + 1 로 나온다. 출처 연습문제 26 은 해가 하나뿐이라는 것을 두 해의 차가 엄격한 최댓값이나 최솟값을 가질 수 없다는 논법으로 보이게 하고, 연습문제 24 는 'Show that these conditions determine w_x' 라고만 한다. 이 항목의 (1)은 그것을 N_A 의 존재 하나로 보인다. 출처 연습문제 31(p.431)과 32(p.431)는 유전자 모형과 징검돌 모형에서 비율 함수가 harmonic 이라는 것과 연습문제 27 을 써서 흡수 확률을 처음 비율로 얻게 하고, 연습문제 33(p.431)은 도박꾼의 파산에서 f(i) = i 와 f(i) = (q/p)^i 로 같은 일을 한다. 연습문제 17(p.425)도 유전자 모형에서 흡수 확률이 처음 비율과 같다는 것을 공정한 놀이로 설명하게 한다. 예시 '네 상태의 예에서 경계값 문제' 의 마지막 문장(출발할 때의 값 4 가 흡수될 때 받는 값의 기댓값이라는 것)은 연습문제 27(c)의 내용을 이 예에서 본 것이다. 반례 '가정이 없으면 해가 여럿이거나 없는 예' 의 행렬은 흡수 상태와 흡수 연쇄의 반례 '흡수 상태가 있어도 흡수 연쇄가 아닌 예' 의 것이다. 확인 질문 '흡수 상태가 하나뿐이면 한 단계 평균과 같은 함수는?' 의 결론(상수함수뿐)은 출처가 정칙 연쇄에 대해 Theorem 11.8 의 (b)(p.435)로, 에르고딕 연쇄에 대해 11.3절 연습문제 31(p.447)로 진술하는 'Px = x 이면 x 는 c 의 배수' 와 같은 꼴이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, p = 1/2 의 z(M − z)와 일반 p 의 기대 지속 시간 식 대조). 확률 0 인 경로와 M = 2 에서 거짓이던 문장 3건과 출처 메모 2건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
$s$, $t$, $\tau$, $\sigma$, $Q_A$, $R_A$와 $A$ 밖의 상태는 [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 것이고, $N_A$는 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 것이며, $c_m$은 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이다. 첫 도달 경로 공간 $\mathcal{H}_x^A$, 그 기댓값 $\mathbb{E}_x^A$, 도달 시각 $T$, 도달한 상태 $X_T$는 [[first-hitting-path-space|첫 도달 경로 공간]]의 것이고, $g(X_T)$는 [[first-step-equations|첫걸음 방정식]]의 것이다. 흡수 연쇄, 흡수 상태, 일시 상태, $A_P$, $Q$, $R$, $N$은 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 것이다.

아래 (1)–(3)에서 $r$은 자연수, $P = (p_{i,j})$는 $r \times r$ 전이행렬, $A$는 $\{1, \dots, r\}$의 부분집합이고, $A$ 밖의 모든 상태에서 $A$에 갈 수 있으며 $t \ge 1$이라고 가정한다. 근본 행렬의 (6)에 의해 $s \ge 1$이다. $g : A \to \mathbb{R}$와 $h : \{1, \dots, r\} - A \to \mathbb{R}$는 함수이다.

**경계값 문제.** 함수 $f : \{1, \dots, r\} - A \to \mathbb{R}$가 $A$ 밖의 모든 상태 $x$에서
$$
\begin{aligned}
f(x) &= \sum_{x' \notin A} p_{x,x'} f(x') \\
&\quad + \sum_{a \in A} p_{x,a}\, g(a) + h(x)
\end{aligned}
$$
를 만족할 때 $f$를 **$(g, h)$의 경계값 문제의 해**라 한다. 첫 합은 $A$ 밖의 상태 $x'$ 전체에 대한 것이다. 이 항목에서 $f$의 열, $g$의 열, $h$의 열은 $\kappa$번째 성분이 $f(\tau(\kappa))$인 $t \times 1$ 행렬, $b$번째 성분이 $g(\sigma(b))$인 $s \times 1$ 행렬, $\kappa$번째 성분이 $h(\tau(\kappa))$인 $t \times 1$ 행렬을 뜻하고, 각각 $F$, $G$, $H$로 쓴다.

다음이 성립한다.

1. (해는 하나뿐) $(g, h)$의 경계값 문제의 해는 꼭 하나 있고, 그 열은 $F = N_A (R_A G + H)$이다.
2. ($h = 0$) $h$가 모든 곳에서 $0$이면 해는 $A$ 밖의 상태 $x$에서의 값이 $\mathbb{E}_x^A(g(X_T))$인 함수이다. 그 열은 $N_A R_A G$이다. 곧 $x = \tau(\kappa)$이면
   $$
   \begin{aligned}
   &\mathbb{E}_x^A(g(X_T)) \\
   &\quad = \sum_{b=1}^{s} (N_A R_A)_{\kappa,b}\, g(\sigma(b))
   \end{aligned}
   $$
   이다.
3. ($g = 0$, $h = 1$) $g$가 모든 곳에서 $0$이고 $h$가 모든 곳에서 $1$이면 해는 $x$에서의 값이 $\mathbb{E}_x^A(T)$인 함수이고, 그 열은 $N_A c_t$이다.
4. (흡수 연쇄에서 한 단계 평균과 같은 함수) $P$가 흡수 연쇄이고 $t \ge 1$이라 하자. $u : \{1, \dots, r\} \to \mathbb{R}$가 함수이다.
   - (i) 모든 상태 $i$에서 $u(i) = \sum_{j=1}^{r} p_{i,j}\, u(j)$인 것은 정확히 모든 $\kappa \in \{1, \dots, t\}$에서
     $$
     \begin{aligned}
     &u(\tau(\kappa)) \\
     &\quad = \sum_{b=1}^{s} (N R)_{\kappa,b}\, u(\sigma(b))
     \end{aligned}
     $$
     일 때이다. 따라서 흡수 상태에서의 값을 아무렇게나 주면, 그 값을 갖고 모든 $i$에서 $u(i) = \sum_{j} p_{i,j}\, u(j)$인 $u$가 꼭 하나 있다.
   - (ii) 모든 상태 $i$에서 $u(i) = \sum_{j=1}^{r} p_{i,j}\, u(j)$이면, 모든 상태 $i$에서 $u(i) = \mathbb{E}_i^{A_P}(u(X_T))$이다. 여기서 $u(X_T)$는 $\zeta$에서의 값이 $u(X_T(\zeta))$인 확률변수이다.
:::

:::english
$s$, $t$, $\tau$, $\sigma$, $Q_A$, $R_A$ and the states outside $A$ are as in the entry on the transition matrix restricted outside a set, $N_A$ is as in the entry on the fundamental matrix of a set, and $c_m$ is as in the entry on probability vectors and transition matrices. The first-hitting path space $\mathcal{H}_x^A$, its expectation $\mathbb{E}_x^A$, the hitting time $T$ and the state reached $X_T$ are as in the entry on first-hitting path spaces, and $g(X_T)$ is as in the entry on first-step equations. Absorbing chains, absorbing states, transient states, $A_P$, $Q$, $R$ and $N$ are as in the entry on absorbing states and absorbing chains.

In (1)–(3) below, $r$ is a natural number, $P = (p_{i,j})$ is an $r \times r$ transition matrix and $A$ is a subset of $\{1, \dots, r\}$, and we assume that it is possible to go from every state outside $A$ to $A$ and that $t \ge 1$. By (6) of the entry on the fundamental matrix, $s \ge 1$. $g : A \to \mathbb{R}$ and $h : \{1, \dots, r\} - A \to \mathbb{R}$ are functions.

**Boundary value problem.** A function $f : \{1, \dots, r\} - A \to \mathbb{R}$ is called a **solution of the boundary value problem for $(g, h)$** if for every state $x$ outside $A$
$$
\begin{aligned}
f(x) &= \sum_{x' \notin A} p_{x,x'} f(x') \\
&\quad + \sum_{a \in A} p_{x,a}\, g(a) + h(x),
\end{aligned}
$$
the first sum being over all states $x'$ outside $A$. In this entry the columns of $f$, $g$ and $h$ are the $t \times 1$ matrix whose $\kappa$-th entry is $f(\tau(\kappa))$, the $s \times 1$ matrix whose $b$-th entry is $g(\sigma(b))$ and the $t \times 1$ matrix whose $\kappa$-th entry is $h(\tau(\kappa))$; they are denoted $F$, $G$ and $H$.

The following hold.

1. (Exactly one solution) The boundary value problem for $(g, h)$ has exactly one solution, and its column is $F = N_A (R_A G + H)$.
2. ($h = 0$) If $h$ is $0$ everywhere, the solution is the function whose value at a state $x$ outside $A$ is $\mathbb{E}_x^A(g(X_T))$. Its column is $N_A R_A G$; that is, if $x = \tau(\kappa)$, then
   $$
   \begin{aligned}
   &\mathbb{E}_x^A(g(X_T)) \\
   &\quad = \sum_{b=1}^{s} (N_A R_A)_{\kappa,b}\, g(\sigma(b)).
   \end{aligned}
   $$
3. ($g = 0$, $h = 1$) If $g$ is $0$ everywhere and $h$ is $1$ everywhere, the solution is the function whose value at $x$ is $\mathbb{E}_x^A(T)$, and its column is $N_A c_t$.
4. (Functions equal to their one-step average in an absorbing chain) Let $P$ be an absorbing chain with $t \ge 1$, and let $u : \{1, \dots, r\} \to \mathbb{R}$ be a function.
   - (i) $u(i) = \sum_{j=1}^{r} p_{i,j}\, u(j)$ for every state $i$ if and only if for every $\kappa \in \{1, \dots, t\}$
     $$
     \begin{aligned}
     &u(\tau(\kappa)) \\
     &\quad = \sum_{b=1}^{s} (N R)_{\kappa,b}\, u(\sigma(b))
     \end{aligned}.
     $$
     Hence, for any prescribed values at the absorbing states, there is exactly one $u$ with those values and $u(i) = \sum_{j} p_{i,j}\, u(j)$ for every $i$.
   - (ii) If $u(i) = \sum_{j=1}^{r} p_{i,j}\, u(j)$ for every state $i$, then $u(i) = \mathbb{E}_i^{A_P}(u(X_T))$ for every state $i$, where $u(X_T)$ is the random variable whose value at $\zeta$ is $u(X_T(\zeta))$.
:::

## 직관

$A$를 "경계"로 보면, 경계값 문제는 경계에서의 값 $g$와 안쪽의 몫 $h$를 주고 안쪽의 값 $f$를 찾는 문제입니다. 식은 "지금의 값은 한 걸음 뒤의 값의 평균에 $h$를 더한 것"이라는 뜻이고, 한 걸음에 경계로 가면 그곳의 $g$를 씁니다. 안쪽의 상태가 $t$개이므로 이것은 미지수가 $t$개인 일차연립방정식이고, 열로 쓰면 $(I_t - Q_A)F = R_A G + H$입니다. $I_t - Q_A$가 가역이므로 해는 꼭 하나입니다((1)).

첫걸음 방정식이 보여 주듯이 "도달한 상태에서 받는 값 $g(X_T)$의 기댓값"과 "도달 시각의 기댓값"은 이 꼴의 식을 만족합니다. 해가 하나뿐이므로 그 기댓값들은 이 방정식을 풀어 얻을 수 있습니다((2), (3)). [[absorption-probabilities|흡수 확률과 근본 행렬]]의 흡수 확률은 $g$가 $A$의 한 상태에서만 $1$이고 나머지에서 $0$인 경우입니다.

흡수 연쇄에서 모든 상태의 값이 한 단계 평균과 같은 $u$는, 그 상태에서의 재산을 $u(i)$로 하는 놀이를 한 걸음 해도 재산의 기댓값이 그대로인 함수입니다. 흡수 상태에서는 그 식이 저절로 성립하므로, 조건은 일시 상태에서의 식뿐이고 그것은 $g = u$, $h = 0$인 경계값 문제입니다. 그래서 흡수 상태의 값을 정하면 $u$가 정해지고, 출발할 때의 재산은 흡수될 때 받는 재산의 기댓값과 같습니다((4)). 출처는 이것을 "유한한 상태공간 위의 공정한 놀이는 끝까지 공정하다"고 말합니다.

## 증명

:::idea
(1)은 경계값 문제의 식을 열로 쓰면 $F = Q_A F + (R_A G + H)$가 된다는 것과 [[fundamental-matrix-of-a-set|집합에 대한 근본 행렬]]의 (4)의 (i)이다. (2), (3)은 [[first-step-equations|첫걸음 방정식]]의 (4)와 (3)이 같은 식을 준다는 것에 (1)의 유일성을 쓴다. (4)는 흡수 상태의 행에서 식이 저절로 성립하고 일시 상태의 행이 $(u|_{A_P}, 0)$의 경계값 문제라는 것이다.
:::

:::proof
"유한 합 항목"은 [[sum-over-a-finite-set|유한집합 위의 합]]을 뜻한다. [[transition-matrix-outside-a-set|집합 밖으로 제한한 행렬]]의 (1)의 (i)과 [[increasing-listing-of-finite-set|유한집합의 크기순 나열]]에 의해 $\tau$는 $\{1, \dots, t\}$에서 $A$ 밖의 상태 전체로의 전단사이고, $\sigma$는 $\{1, \dots, s\}$에서 $A$로의 전단사이다.

**(1)의 증명.** $f : \{1, \dots, r\} - A \to \mathbb{R}$이고 $x = \tau(\kappa)$라 하자. 유한 합 항목의 (3)과 (2)의 (ii)로 두 합을 $\tau$와 $\sigma$를 따라 옮기면, 경계값 문제의 식은
$$
\begin{aligned}
F_\kappa &= \sum_{l=1}^{t} p_{\tau(\kappa), \tau(l)} F_l \\
&\quad + \sum_{b=1}^{s} p_{\tau(\kappa), \sigma(b)} G_b + H_\kappa
\end{aligned}
$$
가 된다. $Q_A$와 $R_A$의 성분의 정의와 행렬의 곱과 합의 정의에 의해 오른쪽은 $Q_A F + R_A G + H$의 $\kappa$번째 성분이다. $\tau$가 전단사이므로 $f$가 해인 것은 정확히 $F = Q_A F + (R_A G + H)$일 때이고, 근본 행렬의 (4)의 (i)을 $q = 1$, $Y = R_A G + H$로 쓰면 이것은 정확히 $F = N_A (R_A G + H)$일 때이다. $\tau$가 전단사이므로 $t \times 1$ 행렬 $N_A(R_A G + H)$마다 그것을 열로 갖는 $f$가 꼭 하나 있다($f(\tau(\kappa))$를 그 $\kappa$번째 성분으로 정한다). 따라서 해는 꼭 하나이다.

**(2)의 증명.** [[first-hitting-path-space|첫 도달 경로 공간]]의 (4)에 의해 모든 상태에서 첫 도달 경로 공간은 이산 확률공간이고, 첫걸음 방정식의 (4)에 의해 $g(X_T)$의 기댓값이 있으며 $A$ 밖의 모든 상태 $x$에서
$$
\begin{aligned}
\mathbb{E}_x^A(g(X_T)) &= \sum_{a \in A} p_{x,a}\, g(a) \\
&\quad + \sum_{x' \notin A} p_{x,x'}\, \mathbb{E}_{x'}^A(g(X_T))
\end{aligned}
$$
이다. 곧 $x$에서의 값이 $\mathbb{E}_x^A(g(X_T))$인 함수는 $(g, 0)$의 경계값 문제의 해이다. (1)에 의해 해는 하나뿐이고 그 열은 $N_A (R_A G + O) = N_A R_A G$이다. 행렬의 곱의 결합법칙과 정의에 의해 $(N_A R_A G)_\kappa = \sum_{b=1}^{s} (N_A R_A)_{\kappa,b} G_b$이다.

**(3)의 증명.** 첫걸음 방정식의 (2)와 (3)에 의해 $A$ 밖의 모든 상태 $x$에서 $\mathbb{E}_x^A(T)$는 실수이고 $\mathbb{E}_x^A(T) = 1 + \sum_{x' \notin A} p_{x,x'}\, \mathbb{E}_{x'}^A(T)$이다. $g = 0$이면 $\sum_{a \in A} p_{x,a}\, g(a) = 0$이므로 이것은 $(0, 1)$의 경계값 문제의 식이다. (1)에 의해 해는 하나뿐이고 그 열은 $N_A (R_A O + c_t) = N_A c_t$이다.

**(4)의 증명.** [[absorption-is-certain|흡수는 확실하다]]의 (1)에 의해 $A = A_P$는 (1)–(3)의 가정을 만족하고, 기호의 약속에 의해 $Q_{A_P} = Q$, $R_{A_P} = R$, $N_{A_P} = N$이다.

(i) $i$가 흡수 상태이면 [[absorbing-chain|흡수 상태와 흡수 연쇄]]의 (1)에 의해 $p_{i,i} = 1$이고 $j \ne i$이면 $p_{i,j} = 0$이므로, 유한 합 항목의 (5)의 (ii)와 (1)의 (iii), (4)의 (iv)에 의해 $\sum_{j=1}^{r} p_{i,j}\, u(j) = u(i)$이다. 곧 흡수 상태의 식은 늘 성립한다. $x$가 일시 상태이면 유한 합 항목의 (2)의 (ii)와 (5)의 (ii)로 $\{1, \dots, r\}$ 위의 합을 나누어
$$
\begin{aligned}
\sum_{j=1}^{r} p_{x,j}\, u(j) &= \sum_{x' \notin A_P} p_{x,x'}\, u(x') \\
&\quad + \sum_{a \in A_P} p_{x,a}\, u(a)
\end{aligned}
$$
이다. 따라서 모든 상태에서 식이 성립하는 것은 정확히 $u$를 일시 상태 전체로 제한한 함수가 $(g, 0)$의 경계값 문제의 해일 때이다. 여기서 $g$는 $u$를 $A_P$로 제한한 함수이고, 그 열의 $b$번째 성분은 $u(\sigma(b))$이다. (2)에 의해 그 해의 열은 $N R G$이므로, 이것은 정확히 진술의 식이 모든 $\kappa$에서 성립할 때이다. 흡수 상태에서의 값 $g$를 주면 (1)에 의해 일시 상태에서의 값이 꼭 하나로 정해지므로 뒤 문장이 나온다.

(ii) 일시 상태 $x$에서는 (i)의 증명과 (2)에 의해 $u(x) = \mathbb{E}_x^{A_P}(g(X_T))$이고, $X_T$의 값은 $A_P$에 있으므로 $g(X_T) = u(X_T)$이다. $i$가 흡수 상태이면 첫걸음 방정식의 (4)를 $g$에 쓰면 $\mathbb{E}_i^{A_P}(u(X_T)) = \sum_{a \in A_P} p_{i,a}\, u(a) + \sum_{x \notin A_P} p_{i,x}\, \mathbb{E}_x^{A_P}(u(X_T))$이고, (i)의 증명에서처럼 $p_{i,i} = 1$이고 다른 $p_{i,j}$는 $0$이므로 이것은 $u(i)$이다.
:::

## 예시와 반례

:::example[네 상태의 예에서 경계값 문제]
[[absorbing-chain|흡수 상태와 흡수 연쇄]]의 예시 '네 상태의 예는 흡수 연쇄'의 $P$에서 흡수 상태 $2$, $4$에 $u(2) = 3$, $u(4) = 6$을 주면, (4)의 (i)과 [[absorption-probabilities|흡수 확률과 근본 행렬]]의 예시 '네 상태의 예에서 흡수 확률'의 $N R$에 의해
$$
\begin{aligned}
u(1) &= \tfrac{2}{3} \cdot 3 + \tfrac{1}{3} \cdot 6 = 4, \\
u(3) &= \tfrac{1}{3} \cdot 3 + \tfrac{2}{3} \cdot 6 = 5
\end{aligned}
$$
입니다. 실제로 첫 행에서 $\frac{1}{2} \cdot 4 + \frac{1}{4} \cdot 3 + \frac{1}{4} \cdot 5 = 4$이고, 셋째 행에서 $\frac{1}{3}(4 + 5 + 6) = 5$입니다. (4)의 (ii)에 의해 상태 $1$에서 출발해 흡수될 때 받는 값 $u(X_T)$의 기댓값은 $4$입니다.

같은 $P$에서 $A = A_P$, $g = 0$, $h = 1$이면 (3)에 의해 해의 열은 $N c_2 = \begin{pmatrix} 11/3 \\ 10/3 \end{pmatrix}$이고, 이것은 [[expected-time-to-absorption|흡수까지 걸리는 시간의 기댓값]]의 예시 '네 상태의 예에서 흡수까지의 시간'의 값입니다.
:::

:::counterexample[가정이 없으면 해가 여럿이거나 없는 예]
[[absorbing-chain|흡수 상태와 흡수 연쇄]]의 반례 '흡수 상태가 있어도 흡수 연쇄가 아닌 예'의
$$
P = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}
$$
와 $A = \{1\}$을 생각합니다. $A$ 밖의 상태 $2$, $3$에서는 $A$에 갈 수 없으므로 이 항목의 가정이 성립하지 않습니다. 경계값 문제의 식은 $f(2) = f(3) + h(2)$, $f(3) = f(2) + h(3)$이고 $g$는 나오지 않습니다. $h = 0$이면 $f(2) = f(3)$인 $f$는 모두 해이므로 해가 하나가 아닙니다. $h$가 모든 곳에서 $1$이면 두 식을 더해 $0 = 2$가 되므로 해가 없습니다. 이 $P$에서 $I_2 - Q_A = \begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$은 가역이 아닙니다.
:::

## 확인 질문

:::check[모든 상태에서 같은 값인 함수]
흡수 연쇄에서 모든 상태에서 $u(i) = c$인 함수는 모든 $i$에서 $u(i) = \sum_j p_{i,j}\, u(j)$를 만족하는가? (4)의 (i)의 식과도 맞는가?

전이행렬의 행의 합은 $1$이므로 $\sum_j p_{i,j}\, c = c$이고, 만족합니다. (4)의 (i)의 오른쪽은 $c \sum_b (N R)_{\kappa,b}$이고 [[absorption-probabilities|흡수 확률과 근본 행렬]]의 (2)에 의해 $\sum_b (N R)_{\kappa,b} = 1$이므로 $c$입니다. 흡수 상태의 값이 모두 $c$이면 (4)의 (i)의 뒤 문장에 의해 이 상수함수가 유일한 $u$입니다.
:::

:::check[흡수 상태가 하나뿐이면 한 단계 평균과 같은 함수는?]
흡수 연쇄에서 $s = 1$이고 $t \ge 1$이면, 모든 $i$에서 $u(i) = \sum_j p_{i,j}\, u(j)$인 $u$는 어떤 함수인가?

[[absorption-probabilities|흡수 확률과 근본 행렬]]의 (2)에 의해 $t \times 1$ 행렬 $N R$은 $N R c_1 = c_t$이므로 그 성분은 모두 $1$입니다. (4)의 (i)에 의해 $u(\tau(\kappa)) = u(\sigma(1))$이므로 $u$는 상수함수뿐입니다.
:::
