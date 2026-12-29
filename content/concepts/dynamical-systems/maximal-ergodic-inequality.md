---
title: 극대 에르고딕 부등식
title_en: Maximal Ergodic Inequality
aliases: [극대 에르고딕 정리, 극대 부등식(에르고딕 이론), 처음 N 개의 시간 평균의 최댓값, maximal ergodic theorem, maximal ergodic lemma, maximal inequality for time averages]
kind: theorem
field: dynamical-systems
msc: ["37A30", "37A05", "28D05"]
level: undergrad
summary: "처음 N 개의 시간 평균 가운데 가장 큰 것이 어떤 수를 넘는 점들의 확률을 함수의 적분으로 어림한다. 점점 커지는 단순함수의 열과 그런 열의 열에 이 어림을 써서, 시간 평균이 한 번이라도 커지는 점들의 집합을 덮는 집합열을 식으로 적는다."
requires: [measure-preserving-map, simple-functions-on-a-set-algebra, set-algebra-probability, null-sets-for-a-set-algebra, integral-on-a-set-algebra, pairing-of-natural-numbers, nonnegative-double-series, set-algebra-probability-from-a-measure-space, measure-preserving-map-examples, algebra-of-intervals-in-unit-interval]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: 7.5절 Theorem 7.10 (p.37–38)
    checked: original
    note: "출처는 확률공간의 적분가능한 함수와 모든 자연수 n 에 걸친 상한으로 정리를 적고, 처음 n 개의 합의 최댓값으로 부등식을 보인 뒤 지배수렴정리로 넘어간다. (1)과 (2)는 유한 번의 단계에 해당한다. 이 항목은 단순함수만 다루고, 모든 n 에 걸친 것은 (3)에서 집합열로 적는다."
  - ref: keane-petersen-ergodic-theorem
    loc: Theorem (p.248–249)
    checked: original
    note: "출처는 상수 대신 T 를 합성해도 거의 어디서나 같은 함수 λ 를 쓰는 더 일반적인 부등식을 보이고, 궤도를 토막으로 나누어 증명한다. (2)의 첫 부등식은 λ 가 상수이고 f 가 단순함수이며 상한을 N 개에서 멈춘 경우이다."
  - ref: shi-ergodic-theory-notes
    loc: Theorem 3.3 (p.7)
    checked: original
    note: "적분가능한 함수의 시간 평균의 상한이 α 를 넘는 집합의 확률을 상수 3 을 붙여 어림한다. (2)의 상수는 1 이다."
  - ref: neri-finitely-additive-ergodic
    loc: "Remark 3.3 (p.13)"
    checked: original
    note: "확률이 유한 가법이기만 한 경우에도 극대 에르고딕 정리의 유사를 얻을 수 있고, 사건의 모임이 집합대수일 뿐이면 가측성에 관한 가정을 더해야 한다고 말한다. 따로 진술하거나 증명하지는 않는다. 이 항목도 σ-대수가 아닌 집합대수에서 극대 부등식을 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
보측계와 시간 평균 $\operatorname{Av}_n f$는 [[measure-preserving-map|보측변환]]의 것이고, 단순함수와 그 적분, $\lVert f \rVert_1$은 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 것이며, $\int_E f\,d\mu = \int f\chi_E\,d\mu$는 [[integral-on-a-set-algebra|집합대수 위의 적분가능한 함수]]의 것이다. $\mu$-영 덮개열과 $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이고, $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이다. 아래에서 $(X, \mathcal{A}, \mu, T)$는 보측계이고 $f$는 단순함수이다. $f$의 값은 음수여도 된다.

**시간 평균의 최댓값.** $X$ 위의 실숫값 함수 $g$와 자연수 $N$에 대하여
$$
\begin{aligned}
&\operatorname{Av}^{*}_{N} g(x) \\
&\quad = \max\{\operatorname{Av}_n g(x) : 1 \le n \le N\}
\end{aligned}
$$
로 정한다. $\operatorname{Av}^{*}_{1} g = g$이다. $g$가 단순함수이면 $\operatorname{Av}^{*}_{N} g$도 단순함수이므로, 모든 실수 $\lambda$에서 $\{\operatorname{Av}^{*}_{N} g > \lambda\}$는 $\mathcal{A}$의 원소이다.

다음이 성립한다.

1. (양수가 되는 점의 집합) $N$이 자연수이고 $E = \{\operatorname{Av}^{*}_{N} f > 0\}$이면 $\int_E f\,d\mu \ge 0$이다.
2. (극대 부등식) $N$이 자연수이고 $\lambda$가 실수이며 $E = \{\operatorname{Av}^{*}_{N} f > \lambda\}$이면
   $$
   \lambda\,\mu(E) \le \int_E f\,d\mu
   $$
   이다. 따라서 $\lambda > 0$이면 $\mu(E) \le \dfrac{1}{\lambda} \lVert f \rVert_1$이다.
3. (점점 커지는 단순함수의 열) $(w_m)$이 단순함수열이고 모든 $x \in X$와 자연수 $m$에서 $0 \le w_m(x) \le w_{m+1}(x)$라 하자. 또 $\lambda$가 양의 실수, $C$가 $0$ 이상인 실수이고 모든 자연수 $m$에서 $\lVert w_m \rVert_1 \le C$라 하자. $E_m = \{\operatorname{Av}^{*}_{m} w_m > \lambda\}$로 두고, $D_1 = E_1$, $m \ge 2$이면 $D_m = E_m - E_{m-1}$로 둔다.
   - (i) $E_m \in \mathcal{A}$이고 $E_m \subseteq E_{m+1}$이다. $(D_m)$은 $\mathcal{A}$의 원소로 된 서로소인 집합열이고
     $$
     \begin{aligned}
     &\bigcup_{m=1}^{\infty} D_m = \bigcup_{m=1}^{\infty} E_m \\
     &\ = \{x : \operatorname{Av}_n w_m(x) > \lambda\text{인} \\
     &\qquad \text{자연수 } n, m\text{이 있다}\}
     \end{aligned}
     $$
     이다.
   - (ii) $\sum_{m=1}^{\infty} \mu(D_m) \le \dfrac{C}{\lambda}$이다.
4. (그런 열의 열) 자연수 $k$, $m$마다 단순함수 $w_{k,m}$이, 자연수 $k$마다 양의 실수 $\lambda_k$와 $0$ 이상인 실수 $C_k$가 정해져 있고, 모든 $k$에서 단순함수열 $(w_{k,m})_m$과 $\lambda_k$, $C_k$가 (3)의 가정을 만족하며 $\sum_{k=1}^{\infty} \dfrac{C_k}{\lambda_k} < \infty$라 하자. $k$마다 (3)에서 정한 집합열을 $(D_{k,m})_m$이라 하고, $\operatorname{Av}_n w_{k,m}(x) > \lambda_k$인 자연수 $n$, $m$이 있는 자연수 $k$가 무한히 많은 $x$ 전체의 집합을 $F$라 하자. 그러면 $i$번째 항이 $D_{\kappa_1(i),\,\kappa_2(i)}$인 집합열은 총합이 $\sum_{k=1}^{\infty} \dfrac{C_k}{\lambda_k}$ 이하인 $F$의 $\mu$-영 덮개열이다. 이 덮개열은 $w_{k,m}$들과 $\lambda_k$들, $T$만으로 정해진다. 따라서 $\mu$-거의 모든 $x$에서 다음과 같은 자연수 $J$가 있다. $k \ge J$인 모든 자연수 $k$와 모든 자연수 $n$, $m$에서 $\operatorname{Av}_n w_{k,m}(x) \le \lambda_k$이다.
:::

:::english
Measure-preserving systems and the time averages $\operatorname{Av}_n f$ are as in the entry on measure-preserving maps; simple functions, their integral and $\lVert f \rVert_1$ are as in the entry on simple functions on an algebra of sets, and $\int_E f\,d\mu = \int f\chi_E\,d\mu$ is as in the entry on integrable functions on an algebra of sets. $\mu$-null cover sequences and "$\mu$-almost everywhere" are as in the entry on null sets for a set-algebra probability space, and $\kappa_1$, $\kappa_2$ are as in the entry on a bijection between $\mathbb{N} \times \mathbb{N}$ and $\mathbb{N}$. Below, $(X, \mathcal{A}, \mu, T)$ is a measure-preserving system and $f$ is a simple function. The values of $f$ may be negative.

**The maximum of the time averages.** For a real-valued function $g$ on $X$ and a natural number $N$ put
$$
\begin{aligned}
&\operatorname{Av}^{*}_{N} g(x) \\
&\quad = \max\{\operatorname{Av}_n g(x) : 1 \le n \le N\}.
\end{aligned}
$$
Then $\operatorname{Av}^{*}_{1} g = g$. If $g$ is a simple function, so is $\operatorname{Av}^{*}_{N} g$, and hence $\{\operatorname{Av}^{*}_{N} g > \lambda\}$ is an element of $\mathcal{A}$ for every real number $\lambda$.

The following hold.

1. (The set where the maximum is positive) If $N$ is a natural number and $E = \{\operatorname{Av}^{*}_{N} f > 0\}$, then $\int_E f\,d\mu \ge 0$.
2. (Maximal inequality) If $N$ is a natural number, $\lambda$ is a real number and $E = \{\operatorname{Av}^{*}_{N} f > \lambda\}$, then
   $$
   \lambda\,\mu(E) \le \int_E f\,d\mu.
   $$
   Hence $\mu(E) \le \dfrac{1}{\lambda} \lVert f \rVert_1$ if $\lambda > 0$.
3. (Increasing sequences of simple functions) Let $(w_m)$ be a sequence of simple functions with $0 \le w_m(x) \le w_{m+1}(x)$ for all $x \in X$ and all natural numbers $m$. Let $\lambda$ be a positive real number and $C$ a real number $\ge 0$ with $\lVert w_m \rVert_1 \le C$ for every natural number $m$. Put $E_m = \{\operatorname{Av}^{*}_{m} w_m > \lambda\}$, and put $D_1 = E_1$ and $D_m = E_m - E_{m-1}$ for $m \ge 2$.
   - (i) $E_m \in \mathcal{A}$ and $E_m \subseteq E_{m+1}$. $(D_m)$ is a sequence of pairwise disjoint elements of $\mathcal{A}$, and
     $$
     \begin{aligned}
     &\bigcup_{m=1}^{\infty} D_m = \bigcup_{m=1}^{\infty} E_m \\
     &\ = \{x : \operatorname{Av}_n w_m(x) > \lambda \\
     &\qquad \text{for some } n, m \in \mathbb{N}\}.
     \end{aligned}
     $$
   - (ii) $\sum_{m=1}^{\infty} \mu(D_m) \le \dfrac{C}{\lambda}$.
4. (A sequence of such sequences) Suppose that a simple function $w_{k,m}$ is given for all natural numbers $k$, $m$, and a positive real number $\lambda_k$ and a real number $C_k \ge 0$ for every natural number $k$, such that for every $k$ the sequence of simple functions $(w_{k,m})_m$ together with $\lambda_k$ and $C_k$ satisfies the hypotheses of (3), and that $\sum_{k=1}^{\infty} \dfrac{C_k}{\lambda_k} < \infty$. For each $k$ let $(D_{k,m})_m$ be the sequence of sets defined in (3), and let $F$ be the set of all $x$ for which there are infinitely many natural numbers $k$ such that $\operatorname{Av}_n w_{k,m}(x) > \lambda_k$ for some natural numbers $n$, $m$. Then the sequence of sets whose $i$-th term is $D_{\kappa_1(i),\,\kappa_2(i)}$ is a $\mu$-null cover sequence of $F$ with total at most $\sum_{k=1}^{\infty} \dfrac{C_k}{\lambda_k}$. This cover sequence is determined by the $w_{k,m}$, the $\lambda_k$ and $T$ alone. Hence for $\mu$-almost every $x$ there is a natural number $J$ as follows. $\operatorname{Av}_n w_{k,m}(x) \le \lambda_k$ for every natural number $k \ge J$ and all natural numbers $n$, $m$.
:::

## 직관

값이 $0$ 이상인 함수 $f$의 적분이 작다고 합시다. 그러면 $f$가 큰 점은 드뭅니다. 시간 평균 $\operatorname{Av}_n f$도 적분이 같으므로, $n$을 하나 정해 두면 $\operatorname{Av}_n f$가 큰 점도 드뭅니다. 그런데 $n$을 정해 두지 않고 "언젠가 한 번이라도 시간 평균이 커지는 점"을 모으면 어떨까요? $n$마다 다른 점이 걸릴 수 있으므로 모두 모으면 많아질 것 같습니다. 이 부등식은 그렇지 않다고 말합니다. $N$이 아무리 커도 어림은 $\tfrac{1}{\lambda}\lVert f \rVert_1$ 그대로입니다.

까닭은 궤도를 따라가 보면 보입니다. 시간 평균이 $\lambda$를 넘는 점에서 출발하면, 앞으로 어떤 길이의 토막 위에서 $f$의 합이 $\lambda$ 곱하기 토막의 길이보다 큽니다. 궤도를 그런 토막들로 덮으면, 걸리는 점이 많을수록 $f$의 합도 커야 합니다. 증명은 토막을 직접 자르지 않고, 앞으로 $N$걸음 안에 얻을 수 있는 가장 큰 합 $M(x)$를 써서 같은 일을 한 줄로 합니다. $M(x)$가 양수인 점에서는 한 걸음 나아갈 때 $M$이 $f(x)$보다 더 많이 줄지 않습니다.

(3)과 (4)는 이 어림을 영집합의 덮개로 바꾸어 둔 것입니다. $N$을 끝없이 키우면 집합 $E_N$들의 합집합은 집합대수의 원소가 아닐 수 있습니다. 그래서 새로 더해지는 부분 $D_N$들로 나누어, 확률의 합이 유한한 집합열로 적습니다.

## 증명

:::idea
$S_n(x)$를 처음 $n$개의 합이라 하고 $M = \max\{0, S_1, \dots, S_N\}$이라 하자. $M(x) > 0$이면 $M(x)$는 어떤 $S_n(x)$이고, 그것은 $f(x)$에 $T(x)$에서 시작하는 $n - 1$개의 합을 더한 것이다.
:::

:::hint
$E$ 위에서 $f \ge M - M \circ T$이다. $E$ 밖에서는 $M - M \circ T$가 $0$ 이하이다.
:::

:::hint
(2)는 $f$에서 상수 $\lambda$를 뺀 함수에 (1)을 쓴 것이다. (3)에서는 $n$과 $m$ 가운데 큰 것 하나로 두 번호를 모두 대신할 수 있는지 본다.
:::

:::proof
[[measure-preserving-map|보측변환]]의 번호는 "보측변환의 (n)"으로, [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 번호는 "단순함수의 (n)"으로 인용한다. $g$가 단순함수이면 $\operatorname{Av}_n g$가 단순함수이고(보측변환의 (6)의 (ii)) 유한 개의 최댓값도 단순함수이므로(단순함수의 (1)의 (v)) $\operatorname{Av}^{*}_{N} g$는 단순함수이다.

**(1)** $0$ 이상인 정수 $n$에 대하여 $S_n(x) = \sum_{k=0}^{n-1} f(T^k(x))$라 하자. $S_0 = 0$이고 자연수 $n$에서 $S_n = n \operatorname{Av}_n f$이며
$$
S_n(x) = f(x) + S_{n-1}(T(x))
$$
이다. $M(x) = \max\{S_n(x) : 0 \le n \le N\}$이라 하면 $M$은 값이 $0$ 이상인 단순함수이고, $M(x) > 0$인 것은 정확히 $1 \le n \le N$인 어떤 $n$에서 $\operatorname{Av}_n f(x) > 0$일 때, 곧 $x \in E$일 때이다.

모든 점에서 $f\chi_E \ge M - M \circ T$이다. 실제로 $x \in E$이면 $M(x) = S_n(x)$인 $1 \le n \le N$이 있고, $0 \le n - 1 \le N$이므로 $M(x) = f(x) + S_{n-1}(T(x)) \le f(x) + M(T(x))$이다. $x \notin E$이면 $M(x) = 0$이고 $M(T(x)) \ge 0$이므로 오른쪽은 $0$ 이하이다. 적분하면 단순함수의 (2)와 보측변환의 (3)에 의해
$$
\begin{aligned}
\int_E f\,d\mu &\ge \int M\,d\mu - \int M \circ T\,d\mu \\
&= 0
\end{aligned}
$$
이다.

**(2)** 값이 $\lambda$인 상수함수를 $f$에서 뺀 함수를 $f - \lambda$로 쓰자. 이것은 단순함수이고 $\operatorname{Av}_n(f - \lambda) = \operatorname{Av}_n f - \lambda$이므로(보측변환의 (6)의 (i)) $\{\operatorname{Av}^{*}_{N}(f - \lambda) > 0\} = E$이다. (1)에 의해 $0 \le \int_E (f - \lambda)\,d\mu = \int_E f\,d\mu - \lambda\,\mu(E)$이다. $\lambda > 0$이면 $\int_E f\,d\mu \le \int |f|\,d\mu = \lVert f \rVert_1$을 $\lambda$로 나눈다.

**(3)** (i) $E_m \in \mathcal{A}$는 위에서 보았다. $n \le n'$이고 $m \le m'$이면 $\operatorname{Av}^{*}_{n} w_m \le \operatorname{Av}^{*}_{n'} w_m \le \operatorname{Av}^{*}_{n'} w_{m'}$이다. 앞은 더 많은 것의 최댓값이기 때문이고, 뒤는 $w_m \le w_{m'}$과 보측변환의 (6)의 (i)에서 나온다. 따라서 $E_m \subseteq E_{m+1}$이다. $E_m$이 증가하므로 $D_m$들은 서로소이고 합집합은 $\bigcup_{m=1}^{\infty} E_m$과 같다. $\operatorname{Av}_n w_m(x) > \lambda$이면 $l = \max\{n, m\}$에서 $\operatorname{Av}^{*}_{l} w_l(x) \ge \operatorname{Av}_n w_m(x) > \lambda$이므로 $x \in E_l$이다. 거꾸로 $x \in E_m$이면 $1 \le n \le m$인 어떤 $n$에서 $\operatorname{Av}_n w_m(x) > \lambda$이다.

(ii) $E_m$은 서로소인 $D_1, \dots, D_m$의 합집합이므로 [[set-algebra-probability|집합대수와 그 위의 확률]]의 (2)의 (ii)와 이 항목의 (2)에 의해
$$
\sum_{i=1}^{m} \mu(D_i) = \mu(E_m) \le \frac{\lVert w_m \rVert_1}{\lambda} \le \frac{C}{\lambda}
$$
이다. 부분합이 모두 $\frac{C}{\lambda}$ 이하이므로 합도 그렇다.

**(4)** [[nonnegative-double-series|0 이상인 이중급수]]의 (2)와 (3)의 (ii)에 의해
$$
\begin{aligned}
&\sum_{i=1}^{\infty} \mu(D_{\kappa_1(i),\,\kappa_2(i)}) \\
&\quad = \sum_{k=1}^{\infty} \sum_{m=1}^{\infty} \mu(D_{k,m}) \\
&\quad \le \sum_{k=1}^{\infty} \frac{C_k}{\lambda_k} < \infty
\end{aligned}
$$
이다. $x \in F$라 하자. (3)의 (i)에 의해 $x \in \bigcup_{m=1}^{\infty} D_{k,m}$인 $k$가 무한히 많다. 이런 $k$마다 $x \in D_{k,m}$인 $m$이 있고, $k$가 다르면 $(k, m)$이 다르므로 그 번호 $i$도 다르다. 따라서 $x \in D_{\kappa_1(i),\,\kappa_2(i)}$인 $i$가 무한히 많고, 이 집합열은 $F$의 $\mu$-영 덮개열이다. $x \notin F$이면 $\operatorname{Av}_n w_{k,m}(x) > \lambda_k$인 $n$, $m$이 있는 $k$는 유한 개이고, 그 모두보다 큰 자연수를 $J$로 잡으면 된다.
:::

## 예시와 반례

:::example[세 점의 순환에서 세어 보기]
$X = \{0, 1, 2\}$에 고른 확률([[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6))을 주고 $T$가 $0$을 $1$로, $1$을 $2$로, $2$를 $0$으로 보낸다고 합시다. $T$는 전단사이므로 보측변환입니다([[measure-preserving-map-examples|보측변환의 예]]의 (3)). $f = \chi_{\{0\}}$이면 $\lVert f \rVert_1 = \tfrac{1}{3}$입니다. $N = 2$이고 $\lambda = \tfrac{2}{5}$이면, $\operatorname{Av}^{*}_{2} f$의 값은 점 $0$에서 $1$, 점 $1$에서 $0$, 점 $2$에서 $\tfrac{1}{2}$이므로 $E = \{0, 2\}$입니다. $\lambda\,\mu(E) = \tfrac{4}{15}$이고 $\int_E f\,d\mu = \tfrac{1}{3}$이어서 부등식이 맞습니다.

$N = 3$이면 점 $1$에서도 $\operatorname{Av}_3 f = \tfrac{1}{3}$입니다. $0 < \lambda < \tfrac{1}{3}$이면 $E = X$이고 부등식은 $\lambda \le \tfrac{1}{3}$이 됩니다. $\lambda$를 $\tfrac{1}{3}$에 가깝게 잡으면 두 쪽이 얼마든지 가까워지므로, $\tfrac{1}{\lambda}\lVert f \rVert_1$ 앞에 $1$보다 작은 상수를 붙인 부등식은 성립하지 않습니다.
:::

:::counterexample[확률을 보존하지 않는 함수에서는 깨질 수 있다]
[[algebra-of-intervals-in-unit-interval|단위구간]]에서 $H(x) = \tfrac{x}{2}$이고 $f = \chi_{[0, 1/4)}$라 합시다. $H$는 보측변환이 아닙니다. 모든 $x \in [0, 1)$과 $k \ge 2$에서 $H^k(x) < \tfrac{1}{4}$이므로 처음 $5$개의 평균은 $\tfrac{3}{5}$ 이상입니다. 따라서 $N = 5$, $\lambda = \tfrac{1}{2}$이면 시간 평균의 최댓값이 $\lambda$를 넘는 점의 집합은 $[0, 1)$ 전체이고 길이가 $1$입니다. $\tfrac{1}{\lambda}\lVert f \rVert_1 = \tfrac{1}{2}$보다 큽니다.
:::

## 확인 질문

:::check[$N = 1$이면 부등식 (2)는 무엇을 말하는가?]
$\operatorname{Av}^{*}_{1} f = f$이므로 $E = \{f > \lambda\}$이고, (2)는 $\lambda\,\mu(\{f > \lambda\}) \le \int_{\{f > \lambda\}} f\,d\mu$입니다. $E$ 위에서 $f > \lambda$이니 $T$ 없이도 바로 알 수 있는 부등식입니다. $N$을 키워 $E$가 커져도 같은 꼴의 부등식이 남는다는 것이 (2)의 내용입니다.
:::

:::check[$f$의 값이 모두 $0$ 이상이고 $\lambda \ge \lVert f \rVert_\infty$이면 (2)의 집합 $E$는 무엇인가?]
공집합입니다. $\operatorname{Av}_n f$는 $f$의 값 $n$개의 평균이므로 $\lVert f \rVert_\infty$를 넘지 않습니다. 이때 부등식은 $0 \le 0$입니다. $f = 0$이고 $\lambda > 0$인 경우도 여기에 듭니다.
:::
