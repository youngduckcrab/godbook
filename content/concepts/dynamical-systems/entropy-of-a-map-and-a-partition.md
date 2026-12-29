---
title: 분할에 관한 변환의 엔트로피
title_en: Entropy of a Map with Respect to a Partition
aliases: [분할에 대한 변환의 엔트로피, 엔트로피율, 분할의 이름, entropy with respect to a partition, entropy rate, iterated partition, name of a point]
kind: theorem
field: dynamical-systems
msc: ["37A35", "28D20", "94A17"]
level: undergrad
summary: "확률을 보존하는 변환을 되풀이하며 점이 어느 조각에 있는지를 처음 n번 적은 것도 유한 분할이다. 그 엔트로피를 n으로 나눈 값은 수렴하고, 극한은 과거를 알 때 다음 한 글자에 남는 엔트로피의 극한과 같다. 이 극한을 분할에 관한 변환의 엔트로피라 하고 분할을 바꿀 때 어떻게 달라지는지를 증명한다."
requires: [entropy-of-a-partition, measure-preserving-map, measure-preserving-map-examples, algebra-of-intervals-in-unit-interval, set-algebra-probability, set-algebra-probability-from-a-measure-space, iterates-of-a-map, number-of-functions, function-composition, inverse-function, injective-surjective-bijective, image-and-preimage, sum-over-a-finite-set, mathematical-induction, limit-is-unique, limit-of-sum-and-product, limits-preserve-inequalities, basic-limits, squeeze-lemma, monotone-convergence-theorem, subsequence, fekete-lemma, natural-logarithm, binary-entropy-function]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "12절의 (12.4), (12.5) (p.114), (12.31)–(12.35) (p.118), (12.51)–(12.55), Lemma 12.11, (12.56)–(12.59)와 Exercise 12.13 (p.120)"
    checked: original
    note: "(12.5)와 (12.32)가 점의 이름과 이름의 분할에 해당한다. (2)의 준가법성과 극한은 (12.51)–(12.55)와 같은 길이다. (3)의 (i)의 합이 (12.59), (ii)의 극한이 (12.56)에 해당한다. 출처는 산술평균의 극한으로 (12.56)을 보이고, 이 항목은 두 부등식으로 바로 보인다. (12.59)의 증명은 출처에서 연습문제이다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 10: Lemma 10.1, Proposition 10.2, Proposition 10.3, Proposition 10.4 (p.18)"
    checked: original
    note: "출처는 이 진술들을 증명 없이 적는다. Lemma 10.1 과 그 뒤의 정의가 (2), Proposition 10.2 가 (3)의 (ii), Proposition 10.3 의 (1)–(3)이 (2)의 (ii), (4)의 (iii), (4)의 (i), Proposition 10.4 의 (1), (2)가 (5)에 해당한다. Proposition 10.3 의 (3)은 왼쪽이 두 분할을 묶은 분할의 엔트로피이다. (6)의 첫 문장은 Proposition 10.4 의 (3)을 분할 하나에 대해 적은 꼴이다."
  - ref: unakafov-keller-conditional-entropy-of-ordinal-patterns
    loc: "3.4절 Theorem 6 (p.13)"
    checked: original
    note: "주기가 k 이하인 점들이 측도 1 을 이루는 변환의 엔트로피가 0 이라는 등식이 들어 있다. (6)의 둘째 문장은 모든 점의 주기가 m 의 약수인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유한 가법 확률, 유한 분할, 엔트로피 $\operatorname{H}(\xi)$와 조건부 엔트로피 $\operatorname{H}(\xi \mid \eta)$, $(\xi, \eta)$, $(\xi_1, \dots, \xi_n)$은 [[entropy-of-a-partition|유한 분할의 엔트로피]]의 것이다. 로그는 [[natural-logarithm|자연로그]]이고 $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]이다. $T^k$은 [[iterates-of-a-map|함수의 반복]]이고 $J^n$은 $J$의 원소의 길이 $n$인 열 전체의 집합이다.

아래에서 $\mu$는 $X$ 위의 집합대수 $\mathcal{A}$ 위의 유한 가법 확률이다. 함수 $T : X \to X$가 **$\mu$를 보존한다**는 것은 정확히 모든 $A \in \mathcal{A}$에서 $T^{-1}(A) \in \mathcal{A}$이고 $\mu(T^{-1}(A)) = \mu(A)$일 때를 말한다. $(X, \mathcal{A}, \mu)$가 집합대수 확률공간이면 이것은 $T$가 [[measure-preserving-map|보측변환]]이라는 말과 같다. 아래에서 $T$는 $\mu$를 보존하고, $J$, $K$는 유한집합이며, $\xi : X \to J$, $\eta : X \to K$는 유한 분할이다. $m$, $n$, $k$는 $0$ 이상인 정수이다.

**길이 $n$인 이름.** $x \in X$에서의 값이 $i$번째 항이 $\xi(T^{i-1}(x))$인 길이 $n$인 열인 함수를 $\xi_{T,n} : X \to J^n$이라 한다. 곧
$$
\begin{aligned}
\xi_{T,n}(x) = \bigl(&\xi(x), \xi(T(x)), \\
&\ \dots, \xi(T^{n-1}(x))\bigr)
\end{aligned}
$$
이다. $\xi_{T,n}(x)$를 $x$의 $\xi$에 관한 길이 $n$인 **이름**(name)이라 한다. $\xi_{T,0}$은 값이 빈 열뿐이다.

**분할에 관한 엔트로피.** 아래 (2)에 의해 수렴하는
$$
\operatorname{ent}(T, \xi) = \lim_{n \to \infty} \frac{\operatorname{H}(\xi_{T,n})}{n}
$$
을 $\xi$에 관한 $T$의 **엔트로피**(entropy of $T$ with respect to $\xi$)라 한다. $\mu$를 밝혀야 하면 $\operatorname{ent}_\mu(T, \xi)$로 쓴다.

다음이 성립한다.

1. (이름의 분할)
   - (i) $T^k$은 $\mu$를 보존하고, $\xi \circ T^k$과 $\xi_{T,n}$은 유한 분할이다. $\xi_{T,n} \circ T^k = (\xi \circ T^k)_{T,n}$이고 $\operatorname{H}(\xi_{T,n} \circ T^k) = \operatorname{H}(\xi_{T,n})$이다. 또 $\operatorname{H}(\xi_{T,0}) = 0$, $\operatorname{H}(\xi_{T,1}) = \operatorname{H}(\xi)$이다.
   - (ii) (이름을 잇기) $x$의 길이 $m + n$인 이름은 $\xi_{T,m}(x)$ 뒤에 $\xi_{T,n}(T^m(x))$를 이은 열이다. 따라서
     $$
     \begin{aligned}
     &\operatorname{H}(\xi_{T,m+n}) \\
     &\quad = \operatorname{H}(\xi_{T,m}, \xi_{T,n} \circ T^m)
     \end{aligned}
     $$
     이다.
2. (극한이 있다)
   - (i) $\operatorname{H}(\xi_{T,m+n}) \le \operatorname{H}(\xi_{T,m}) + \operatorname{H}(\xi_{T,n})$이다.
   - (ii) $n$이 자연수를 달릴 때 $\operatorname{H}(\xi_{T,n})/n$은 수렴하고, 극한 $\operatorname{ent}(T, \xi)$는 이 수들의 하한이다. 모든 자연수 $n$에서
     $$
     \begin{aligned}
     0 &\le \operatorname{ent}(T, \xi) \le \frac{\operatorname{H}(\xi_{T,n})}{n} \\
     &\le \operatorname{H}(\xi) \le \ln |J|
     \end{aligned}
     $$
     이다.
3. (한 글자에 남는 엔트로피) $c_n = \operatorname{H}(\xi \mid \xi_{T,n} \circ T)$로 두자.
   - (i) $c_n = \operatorname{H}(\xi \circ T^n \mid \xi_{T,n}) = \operatorname{H}(\xi_{T,n+1}) - \operatorname{H}(\xi_{T,n})$이다. 따라서 $\operatorname{H}(\xi_{T,n}) = \sum_{0 \le i < n} c_i$이다.
   - (ii) $c_0 = \operatorname{H}(\xi)$이고 $c_{n+1} \le c_n$이며, $c_n$은 $\operatorname{ent}(T, \xi)$로 수렴한다. 특히 모든 $n$에서 $\operatorname{ent}(T, \xi) \le c_n$이다.
   - (iii) $\operatorname{ent}(T, \xi) = \operatorname{H}(\xi)$인 것은 정확히, 모든 자연수 $n$과 $j \in J$, $u \in J^n$에서
     $$
     \begin{aligned}
     &\mu\bigl(\{\xi = j\} \\
     &\qquad \cap \{\xi_{T,n} \circ T = u\}\bigr) \\
     &\quad = \mu(\{\xi = j\}) \\
     &\qquad \cdot \mu(\{\xi_{T,n} = u\})
     \end{aligned}
     $$
     일 때이다.
4. (분할을 바꾸기)
   - (i) $\operatorname{ent}(T, \xi) \le \operatorname{ent}(T, \eta) + \operatorname{H}(\xi \mid \eta)$이다.
   - (ii) $\operatorname{H}(\xi \mid \eta) = 0$이면 $\operatorname{ent}(T, \xi) \le \operatorname{ent}(T, \eta)$이다. 특히 $\alpha : K \to J$가 함수이면 $\operatorname{ent}(T, \alpha \circ \eta) \le \operatorname{ent}(T, \eta)$이고, $\alpha$가 단사이면 등호가 성립한다.
   - (iii) $\operatorname{ent}(T, (\xi, \eta)) \le \operatorname{ent}(T, \xi) + \operatorname{ent}(T, \eta)$이다.
   - (iv) $\xi' : X \to J$도 유한 분할이고 $\delta = \mu(\{\xi \ne \xi'\})$이면
     $$
     \begin{aligned}
     &|\operatorname{ent}(T, \xi) - \operatorname{ent}(T, \xi')| \\
     &\quad \le \operatorname{h}(\delta) + \delta \ln |J|
     \end{aligned}
     $$
     이다.
5. (이름의 분할로 바꾸기와 역함수)
   - (i) $m \ge 1$이면 $\operatorname{ent}(T, \xi_{T,m}) = \operatorname{ent}(T, \xi)$이다.
   - (ii) $\operatorname{ent}(T, \xi \circ T^k) = \operatorname{ent}(T, \xi)$이다.
   - (iii) $T$가 전단사이고 모든 $A \in \mathcal{A}$에서 $T(A) \in \mathcal{A}$이면, $T$의 역함수 $S$도 $\mu$를 보존하고 $\operatorname{ent}(S, \xi) = \operatorname{ent}(T, \xi)$이다.
6. (반복) $m \ge 1$이면 $\operatorname{ent}(T^m, \xi_{T,m}) = m \operatorname{ent}(T, \xi)$이다. $m \ge 1$이고 $T^m$이 항등함수이면 $\operatorname{ent}(T, \xi) = 0$이다.
:::

:::english
Finitely additive probabilities, finite partitions, the entropy $\operatorname{H}(\xi)$, the conditional entropy $\operatorname{H}(\xi \mid \eta)$, and the partitions $(\xi, \eta)$, $(\xi_1, \dots, \xi_n)$ are as in the entry on the entropy of a finite partition. The logarithm is the natural logarithm, and $\operatorname{h}$ is the binary entropy function. $T^k$ denotes an iterate of a map, and $J^n$ is the set of all sequences of length $n$ of elements of $J$.

Below, $\mu$ is a finitely additive probability on an algebra of sets $\mathcal{A}$ on $X$. A function $T : X \to X$ **preserves $\mu$** if and only if $T^{-1}(A) \in \mathcal{A}$ and $\mu(T^{-1}(A)) = \mu(A)$ for every $A \in \mathcal{A}$. If $(X, \mathcal{A}, \mu)$ is a set-algebra probability space, this is the same as saying that $T$ is a measure-preserving map. Below, $T$ preserves $\mu$, $J$ and $K$ are finite sets, and $\xi : X \to J$, $\eta : X \to K$ are finite partitions. The letters $m$, $n$, $k$ denote nonnegative integers.

**Names of length $n$.** Let $\xi_{T,n} : X \to J^n$ be the function whose value at $x \in X$ is the sequence of length $n$ with $i$-th term $\xi(T^{i-1}(x))$. That is,
$$
\begin{aligned}
\xi_{T,n}(x) = \bigl(&\xi(x), \xi(T(x)), \\
&\ \dots, \xi(T^{n-1}(x))\bigr) .
\end{aligned}
$$
We call $\xi_{T,n}(x)$ the **name** of length $n$ of $x$ with respect to $\xi$. The only value of $\xi_{T,0}$ is the empty sequence.

**Entropy with respect to a partition.** The limit
$$
\operatorname{ent}(T, \xi) = \lim_{n \to \infty} \frac{\operatorname{H}(\xi_{T,n})}{n} ,
$$
which exists by (2) below, is called the **entropy of $T$ with respect to $\xi$**. If $\mu$ has to be specified, we write $\operatorname{ent}_\mu(T, \xi)$.

The following hold.

1. (Partitions into names)
   - (i) $T^k$ preserves $\mu$, and $\xi \circ T^k$ and $\xi_{T,n}$ are finite partitions. We have $\xi_{T,n} \circ T^k = (\xi \circ T^k)_{T,n}$ and $\operatorname{H}(\xi_{T,n} \circ T^k) = \operatorname{H}(\xi_{T,n})$. Moreover $\operatorname{H}(\xi_{T,0}) = 0$ and $\operatorname{H}(\xi_{T,1}) = \operatorname{H}(\xi)$.
   - (ii) (Concatenating names) The name of length $m + n$ of $x$ is $\xi_{T,m}(x)$ followed by $\xi_{T,n}(T^m(x))$. Hence
     $$
     \begin{aligned}
     &\operatorname{H}(\xi_{T,m+n}) \\
     &\quad = \operatorname{H}(\xi_{T,m}, \xi_{T,n} \circ T^m) .
     \end{aligned}
     $$
2. (Existence of the limit)
   - (i) $\operatorname{H}(\xi_{T,m+n}) \le \operatorname{H}(\xi_{T,m}) + \operatorname{H}(\xi_{T,n})$.
   - (ii) As $n$ runs through the natural numbers, $\operatorname{H}(\xi_{T,n})/n$ converges, and the limit $\operatorname{ent}(T, \xi)$ is the infimum of these numbers. For every natural number $n$,
     $$
     \begin{aligned}
     0 &\le \operatorname{ent}(T, \xi) \le \frac{\operatorname{H}(\xi_{T,n})}{n} \\
     &\le \operatorname{H}(\xi) \le \ln |J| .
     \end{aligned}
     $$
3. (Entropy left in one letter) Put $c_n = \operatorname{H}(\xi \mid \xi_{T,n} \circ T)$.
   - (i) $c_n = \operatorname{H}(\xi \circ T^n \mid \xi_{T,n}) = \operatorname{H}(\xi_{T,n+1}) - \operatorname{H}(\xi_{T,n})$. Hence $\operatorname{H}(\xi_{T,n}) = \sum_{0 \le i < n} c_i$.
   - (ii) $c_0 = \operatorname{H}(\xi)$ and $c_{n+1} \le c_n$, and $c_n$ converges to $\operatorname{ent}(T, \xi)$. In particular $\operatorname{ent}(T, \xi) \le c_n$ for every $n$.
   - (iii) $\operatorname{ent}(T, \xi) = \operatorname{H}(\xi)$ if and only if
     $$
     \begin{aligned}
     &\mu\bigl(\{\xi = j\} \\
     &\qquad \cap \{\xi_{T,n} \circ T = u\}\bigr) \\
     &\quad = \mu(\{\xi = j\}) \\
     &\qquad \cdot \mu(\{\xi_{T,n} = u\})
     \end{aligned}
     $$
     for every natural number $n$ and all $j \in J$, $u \in J^n$.
4. (Changing the partition)
   - (i) $\operatorname{ent}(T, \xi) \le \operatorname{ent}(T, \eta) + \operatorname{H}(\xi \mid \eta)$.
   - (ii) If $\operatorname{H}(\xi \mid \eta) = 0$, then $\operatorname{ent}(T, \xi) \le \operatorname{ent}(T, \eta)$. In particular, if $\alpha : K \to J$ is a function, then $\operatorname{ent}(T, \alpha \circ \eta) \le \operatorname{ent}(T, \eta)$, with equality if $\alpha$ is injective.
   - (iii) $\operatorname{ent}(T, (\xi, \eta)) \le \operatorname{ent}(T, \xi) + \operatorname{ent}(T, \eta)$.
   - (iv) If $\xi' : X \to J$ is also a finite partition and $\delta = \mu(\{\xi \ne \xi'\})$, then
     $$
     \begin{aligned}
     &|\operatorname{ent}(T, \xi) - \operatorname{ent}(T, \xi')| \\
     &\quad \le \operatorname{h}(\delta) + \delta \ln |J| .
     \end{aligned}
     $$
5. (Passing to partitions into names, and inverses)
   - (i) If $m \ge 1$, then $\operatorname{ent}(T, \xi_{T,m}) = \operatorname{ent}(T, \xi)$.
   - (ii) $\operatorname{ent}(T, \xi \circ T^k) = \operatorname{ent}(T, \xi)$.
   - (iii) If $T$ is bijective and $T(A) \in \mathcal{A}$ for every $A \in \mathcal{A}$, then the inverse $S$ of $T$ also preserves $\mu$ and $\operatorname{ent}(S, \xi) = \operatorname{ent}(T, \xi)$.
6. (Iterates) If $m \ge 1$, then $\operatorname{ent}(T^m, \xi_{T,m}) = m \operatorname{ent}(T, \xi)$. If $m \ge 1$ and $T^m$ is the identity, then $\operatorname{ent}(T, \xi) = 0$.
:::

## 직관

점 $x$를 $\mu$에 따라 고르고 $x$, $T(x)$, $T^2(x)$, …가 어느 조각에 있는지를 차례로 적습니다. 처음 $n$번을 적은 것이 길이 $n$인 이름입니다. $\operatorname{H}(\xi_{T,n})$은 이름 전체의 불확실함이므로 $\operatorname{H}(\xi_{T,n})/n$은 한 글자에 드는 불확실함의 평균입니다. $\operatorname{ent}(T, \xi)$는 오래 적었을 때의 이 평균입니다.

(3)은 같은 수를 다르게 읽습니다. 지금까지의 글자를 모두 안 채 다음 글자를 기다린다고 합시다. 남은 불확실함이 $c_n = \operatorname{H}(\xi \circ T^n \mid \xi_{T,n})$입니다. 아는 글자가 많을수록 $c_n$은 커지지 않고, 그 극한이 $\operatorname{ent}(T, \xi)$입니다. 앞의 글자들이 뒤의 글자를 거의 정해 버리는 변환이면 이 수가 $0$이고, 매번 새 동전을 던지는 것처럼 글자가 나오면 이 수는 $\operatorname{H}(\xi)$입니다.

$T$를 되풀이해도 확률이 보존된다는 것이 여기서 꼭 필요합니다. 이름의 뒤 토막 $\xi_{T,n} \circ T^m$이 처음 토막 $\xi_{T,n}$과 같은 분포를 가져야 준가법성이 나오기 때문입니다.

## 증명

:::idea
길이 $m + n$인 이름은 두 토막의 결합이고, 뒤 토막의 엔트로피는 $T^m$이 확률을 보존하므로 $\operatorname{H}(\xi_{T,n})$이다. 그래서 엔트로피의 열이 준가법이고 페케테의 보조정리가 극한을 준다. (3)은 이름에 글자 하나를 더할 때 늘어나는 양을 연쇄 법칙으로 적은 것이다. 나머지는 길이 $n$인 이름에 대한 부등식을 세우고 $n$으로 나누어 극한을 잡는다.
:::

:::hint[1]
길이 $m + n$인 이름을 처음 $m$글자와 나머지 $n$글자로 나누어 보자. 나머지 $n$글자는 어느 점의 이름인가?
:::

:::hint[2]
$\operatorname{H}(\xi_{T,n+1})$을 두 가지로 나누어 보자. 첫 글자를 떼어 내는 것과 마지막 글자를 떼어 내는 것이다.
:::

:::hint[3]
$\operatorname{ent}(T, \xi)$와 $\operatorname{ent}(T, \eta)$를 비교하려면 $\operatorname{H}(\xi_{T,n} \mid \eta_{T,n})$을 글자마다의 조건부 엔트로피의 합으로 어림하자.
:::

:::proof
[[entropy-of-a-partition|유한 분할의 엔트로피]]의 번호를 "분할의 (4)"처럼 쓴다. $a_n = \operatorname{H}(\xi_{T,n})$으로 둔다.

**(1)** (i) $T^0$은 항등함수이므로 $\mu$를 보존한다. $T^k$이 $\mu$를 보존하면 $A \in \mathcal{A}$에서 $(T^{k+1})^{-1}(A) = (T^k)^{-1}(T^{-1}(A))$이므로 $T^{k+1}$도 보존한다. 분할의 (6)을 $\varphi = T^k$에 쓰면 $\xi \circ T^k$은 유한 분할이고, 분할의 (1)의 (iii)에 의해 $\xi_{T,n} = (\xi, \xi \circ T, \dots, \xi \circ T^{n-1})$도 유한 분할이다. $T^{i-1} \circ T^k = T^k \circ T^{i-1}$이므로 $\xi_{T,n} \circ T^k$과 $(\xi \circ T^k)_{T,n}$의 $i$번째 항이 같다. 엔트로피가 같다는 것은 다시 분할의 (6)이다. $\xi_{T,0}$은 상수함수이므로 분할의 (3)의 (i)에 의해 엔트로피가 $0$이다. $J$에서 길이 $1$인 열로 가는 전단사를 $\xi$에 합성한 것이 $\xi_{T,1}$이므로 분할의 (4)의 (ii)에 의해 $\operatorname{H}(\xi_{T,1}) = \operatorname{H}(\xi)$이다.

(ii) $1 \le i \le n$이면 $\xi(T^{m+i-1}(x)) = \xi(T^{i-1}(T^m(x)))$이므로 첫 문장이 성립한다. 열을 처음 $m$항과 나머지 $n$항으로 나누는 함수 $J^{m+n} \to J^m \times J^n$은 전단사이고, 그것을 $\xi_{T,m+n}$에 합성한 것이 $(\xi_{T,m}, \xi_{T,n} \circ T^m)$이다. 그러므로 분할의 (4)의 (ii)에 의해 엔트로피가 같다.

**(2)** (1)과 분할의 (5)의 (ii)에 의해
$$
\begin{aligned}
a_{m+n} &\le a_m + \operatorname{H}(\xi_{T,n} \circ T^m) \\
&= a_m + a_n
\end{aligned}
$$
이다. 따라서 자연수 $n$에 대한 $(a_n)$은 준가법 수열이고 $a_n \ge 0$이다. [[fekete-lemma|페케테의 보조정리]]의 (2)에 의해 $a_n/n$은 그 값들의 하한으로 수렴한다. $0$은 이 값들의 하계이므로 $0 \le \operatorname{ent}(T, \xi) \le a_n/n$이다. 같은 항목의 (1)에 의해 $a_n \le n a_1 = n \operatorname{H}(\xi)$이고, 분할의 (3)의 (i)에 의해 $\operatorname{H}(\xi) \le \ln |J|$이다.

**(3)** (i) 길이 $n + 1$인 이름을 처음 $n$글자와 마지막 한 글자로 나누면, (1)의 (ii)와 연쇄 법칙(분할의 (4)의 (i))에 의해 $a_{n+1} = a_n + \operatorname{H}(\xi \circ T^n \mid \xi_{T,n})$이다. 여기서 길이 $1$인 열과 그 항은 전단사로 바꾸어도 조건부 엔트로피가 같다(분할의 (4)의 (ii)). 첫 글자와 나머지 $n$글자로 나누면
$$
\begin{aligned}
a_{n+1} &= \operatorname{H}(\xi, \xi_{T,n} \circ T) \\
&= \operatorname{H}(\xi_{T,n} \circ T) + c_n \\
&= a_n + c_n
\end{aligned}
$$
이다. 두 식에서 $c_n$의 두 표현이 나오고, $a_0 = 0$이므로 더하면 마지막 식이 나온다.

(ii) $c_0 = a_1 - a_0 = \operatorname{H}(\xi)$이다. $\xi_{T,n} \circ T$는 $\xi_{T,n+1} \circ T$에 처음 $n$항을 남기는 함수를 합성한 것이므로 분할의 (4)의 (ii)에 의해 $c_{n+1} \le c_n$이다. $c_n \ge 0$이므로 [[monotone-convergence-theorem|단조수렴 정리]]의 (2)에 의해 $(c_n)$은 수렴하고, 극한을 $c$라 하면 모든 $n \ge 1$에서 $c \le c_n$이다. $c_1 \le c_0$이므로 $c \le c_0$이기도 하다. (i)의 합에서 $n \ge 1$이면 $a_n \ge nc$이므로 $\operatorname{ent}(T, \xi) \ge c$이다.

거꾸로 자연수 $m$을 고정하자. $n \ge m$이면 $m \le i < n$에서 $c_i \le c_m$이므로
$$
\begin{aligned}
a_n &\le a_m + (n - m)c_m, \\
\frac{a_n}{n} &\le c_m + \frac{a_m - m c_m}{n}
\end{aligned}
$$
이다. $n$을 키우면 [[limits-preserve-inequalities|극한과 부등식]]에 의해 $\operatorname{ent}(T, \xi) \le c_m$이다. 모든 자연수 $m$에서 그러하므로 $\operatorname{ent}(T, \xi) \le c$이다.

(iii) (ii)에 의해 $\operatorname{ent}(T, \xi) \le c_n \le c_0 = \operatorname{H}(\xi)$이다. 따라서 $\operatorname{ent}(T, \xi) = \operatorname{H}(\xi)$이면 모든 자연수 $n$에서 $c_n = \operatorname{H}(\xi)$이고, 거꾸로 모든 자연수 $n$에서 그러하면 극한도 $\operatorname{H}(\xi)$이다. $\operatorname{H}(\xi \mid \xi_{T,n} \circ T) = \operatorname{H}(\xi)$인 것은 분할의 (5)의 (ii)에 의해 두 분할의 교집합의 확률이 곱인 것과 같고, $\mu(\{\xi_{T,n} \circ T = u\}) = \mu(\{\xi_{T,n} = u\})$이므로 진술의 조건이다.

**(4)** (i) $\xi_{T,n}$과 $\eta_{T,n}$은 각각 $\xi \circ T^{i-1}$, $\eta \circ T^{i-1}$($1 \le i \le n$)을 묶은 분할이다. 분할의 (5)의 (iii)과 (6)에 의해
$$
\begin{aligned}
&\operatorname{H}(\xi_{T,n} \mid \eta_{T,n}) \\
&\quad \le \sum_{i=1}^{n} \operatorname{H}(\xi \circ T^{i-1} \mid \eta \circ T^{i-1}) \\
&\quad = n \operatorname{H}(\xi \mid \eta)
\end{aligned}
$$
이다. 분할의 (4)에 의해
$$
\begin{aligned}
\operatorname{H}(\xi_{T,n}) &\le \operatorname{H}(\xi_{T,n}, \eta_{T,n}) \\
&= \operatorname{H}(\eta_{T,n}) \\
&\quad + \operatorname{H}(\xi_{T,n} \mid \eta_{T,n}) \\
&\le \operatorname{H}(\eta_{T,n}) + n \operatorname{H}(\xi \mid \eta)
\end{aligned}
$$
이므로 $n$으로 나누어 극한을 잡는다.

(ii) 첫 문장은 (i)이다. $\operatorname{H}(\alpha \circ \eta \mid \eta) = 0$이다(분할의 (3)의 (iii)). $\alpha$가 단사라 하자. $K$는 공집합이 아니므로 원소 $k_0$을 하나 정하고, $\alpha(k)$에서 $k$, $J - \alpha(K)$에서 $k_0$인 함수 $\beta : J \to K$를 두면 $\eta = \beta \circ (\alpha \circ \eta)$이다. 그래서 반대쪽 부등식도 성립한다.

(iii) $(\xi, \eta)_{T,n}$에 쌍의 열을 두 열의 쌍으로 바꾸는 전단사를 합성하면 $(\xi_{T,n}, \eta_{T,n})$이다. 따라서 $\operatorname{H}((\xi, \eta)_{T,n}) \le \operatorname{H}(\xi_{T,n}) + \operatorname{H}(\eta_{T,n})$이고, $n$으로 나누어 극한을 잡는다.

(iv) (i)과 분할의 (7)의 (i)을 $(\xi, \xi')$과 $(\xi', \xi)$에 쓴다.

**(5)** (i) $n \ge 1$이라 하자. $(\xi_{T,m})_{T,n}(x)$의 $i$번째 항의 $l$번째 항은 $\xi(T^{i+l-2}(x))$이다($1 \le i \le n$, $1 \le l \le m$). $i + l - 1$은 $1$부터 $m + n - 1$까지의 모든 값을 취하므로 $(\xi_{T,m})_{T,n}$과 $\xi_{T,m+n-1}$은 각각 다른 것에 함수를 합성한 것이다. 분할의 (4)의 (ii)에 의해 두 엔트로피는 $a_{m+n-1}$로 같다. $\xi_{T,n}$은 $\xi_{T,m+n-1}$에 함수를 합성한 것이므로 (2)와 함께
$$
a_n \le a_{m+n-1} \le a_n + a_{m-1}
$$
이다. $n$으로 나누면 [[squeeze-lemma|조임 정리]]에 의해 $a_{m+n-1}/n$은 $\operatorname{ent}(T, \xi)$로 수렴한다.

(ii) (1)의 (i)에 의해 $\operatorname{H}((\xi \circ T^k)_{T,n}) = a_n$이다.

(iii) $A \in \mathcal{A}$이면 $S^{-1}(A) = T(A) \in \mathcal{A}$이고, $T$가 단사이므로 $T^{-1}(T(A)) = A$이다. 따라서 $\mu(S^{-1}(A)) = \mu(T^{-1}(T(A))) = \mu(A)$이다. $n \ge 1$이고 $1 \le i \le n$이면 $S^{i-1} \circ T^{n-1} = T^{n-i}$이므로 $\xi_{S,n} \circ T^{n-1}$의 $i$번째 항은 $\xi_{T,n}$의 $n + 1 - i$번째 항이다. 곧 $\xi_{S,n} \circ T^{n-1}$은 $\xi_{T,n}$에 열을 뒤집는 전단사를 합성한 것이다. 분할의 (6)과 (4)의 (ii)에 의해 $\operatorname{H}(\xi_{S,n}) = \operatorname{H}(\xi_{S,n} \circ T^{n-1}) = a_n$이다.

**(6)** $(\xi_{T,m})_{T^m,n}(x)$의 $i$번째 항은 $\xi_{T,m}(T^{m(i-1)}(x))$이다. 이것들을 차례로 이으면 (1)의 (ii)에 의해 $\xi_{T,mn}(x)$이고, 길이 $m$인 열 $n$개를 이어 길이 $mn$인 열을 만드는 함수는 전단사이다. 따라서 $n \ge 1$에서
$$
\frac{1}{n} \operatorname{H}\bigl((\xi_{T,m})_{T^m,n}\bigr) = m \cdot \frac{a_{mn}}{mn}
$$
이다. $n$번째 항이 $a_{mn}/(mn)$인 수열은 $a_n/n$의 [[subsequence|부분수열]]이므로 오른쪽은 $m \operatorname{ent}(T, \xi)$로 수렴한다.

$T^m$이 항등함수이면 모든 $i \ge 0$에서 $T^{m+i} = T^i$이다. 따라서 $n \ge m$일 때 $\xi_{T,n}$은 $\xi_{T,m}$에 함수를 합성한 것이고 $a_n \le a_m$이다. 그러므로 $a_n/n$은 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[세 점을 도는 변환]
$X = \{1, 2, 3\}$에 고른 확률을 주고 $T(1) = 2$, $T(2) = 3$, $T(3) = 1$이라 합시다. $T$는 전단사이므로 보측변환입니다([[measure-preserving-map-examples|보측변환의 예]]의 (3)). $\xi(1) = 1$, $\xi(2) = \xi(3) = 2$라 하면 길이 $2$인 이름은 차례로 $(1, 2)$, $(2, 2)$, $(2, 1)$입니다. 이름이 점을 모두 구별하므로 $\operatorname{H}(\xi_{T,2}) = \ln 3$이고, 더 길게 적어도 새로 알게 되는 것이 없어 $n \ge 2$이면 $\operatorname{H}(\xi_{T,n}) = \ln 3$입니다. $n$으로 나누면 $0$으로 갑니다. (3)의 말로는 $c_0 = \operatorname{H}(\xi) = \operatorname{h}(\tfrac13)$, $c_1 = \ln 3 - \operatorname{h}(\tfrac13) = \tfrac23 \ln 2$이고 $c_2$부터는 $0$입니다.
:::

:::example[3배 사상과 두 분할]
$([0, 1), \mathcal{I}, \lambda)$에서 $T_3$은 $x$의 삼진 전개의 첫 자리를 지우는 [[measure-preserving-map-examples|3배 사상]]입니다. $\eta$를 $[0, \tfrac13)$, $[\tfrac13, \tfrac23)$, $[\tfrac23, 1)$에서 차례로 $0$, $1$, $2$라 합시다. 그 항목의 (2)의 (i)에 의해 $T_3^{-1}([c, d))$는 이 세 구간에 길이 $(d - c)/3$인 조각을 하나씩 가집니다. 유한 개를 더하면 모든 $A \in \mathcal{I}$에서
$$
\begin{aligned}
&\lambda\bigl(\{\eta = j\} \cap T_3^{-1}(A)\bigr) \\
&\quad = \tfrac13 \lambda(A)
\end{aligned}
$$
입니다. $A = \{\eta_{T_3,n} = u\}$로 두면 (3)의 (iii)의 조건이 성립하므로 $\operatorname{ent}(T_3, \eta) = \operatorname{H}(\eta) = \ln 3$입니다.

$\xi$를 $[0, \tfrac13)$에서 $1$, $[\tfrac13, 1)$에서 $2$라 해도 같은 식을 더해 $\lambda(\{\xi = j\} \cap T_3^{-1}(A)) = \lambda(\{\xi = j\})\lambda(A)$를 얻습니다. 그래서 $\operatorname{ent}(T_3, \xi) = \operatorname{H}(\xi) = \operatorname{h}(\tfrac13)$, 약 $0.637$입니다. $\ln 3$은 약 $1.099$입니다. 같은 변환이라도 무엇을 적느냐에 따라 값이 다릅니다.
:::

:::counterexample[확률을 보존하지 않는 함수의 예]
$X = \{1, 2, 3\}$, $\mathcal{A} = \mathscr{P}(X)$에서 $\mu(\{1\}) = 0$, $\mu(\{2\}) = \mu(\{3\}) = \tfrac12$이라 하고 $T(1) = 1$, $T(2) = 1$, $T(3) = 3$이라 합시다. $T^{-1}(\{1\}) = \{1, 2\}$의 확률은 $\tfrac12$이므로 $T$는 $\mu$를 보존하지 않습니다. $\xi(1) = 1$, $\xi(2) = \xi(3) = 2$라 하면 $\operatorname{H}(\xi) = 0$이지만, 길이 $2$인 이름은 $2$에서 $(2, 1)$, $3$에서 $(2, 2)$이므로 $\operatorname{H}((\xi, \xi \circ T)) = \ln 2$입니다. 첫 글자가 거의 정해져 있어도 다음 글자는 그렇지 않아서 준가법성이 성립하지 않습니다.
:::

## 확인 질문

:::check[$\xi$가 상수함수이면 $\operatorname{ent}(T, \xi)$는 얼마인가? 거꾸로 $\operatorname{ent}(T, \xi) = 0$이면 $\xi$는 확률이 $1$인 조각을 갖는가?]
상수함수이면 모든 $n$에서 $\operatorname{H}(\xi_{T,n}) = 0$이므로 $\operatorname{ent}(T, \xi) = 0$입니다. 거꾸로는 성립하지 않습니다. 세 점을 도는 변환의 예에서 $\operatorname{ent}(T, \xi) = 0$이지만 조각의 확률은 $\tfrac13$과 $\tfrac23$입니다. $\operatorname{ent}(T, \xi) = 0$은 글자가 정해져 있다는 말이 아니라, 앞의 글자들을 알면 다음 글자에 남는 불확실함이 $0$으로 간다는 말입니다.
:::

:::check[$\operatorname{H}(\xi_{T,n})/n$은 $n$이 커질 때 단조감소하는가?]
그렇습니다. (3)에 의해 $\operatorname{H}(\xi_{T,n})/n$은 $c_0, \dots, c_{n-1}$의 평균이고 $c_n$은 이 수들 이하입니다. 그러므로 평균에 $c_n$을 하나 더 넣어도 평균은 커지지 않습니다. 준가법성만 쓰면 $\operatorname{H}(\xi_{T,2n})/(2n) \le \operatorname{H}(\xi_{T,n})/n$처럼 배수인 길이끼리의 비교만 나옵니다.
:::
