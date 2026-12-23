---
title: 국소 유계인 함수족
title_en: Locally Bounded Families of Functions
aliases: [국소 유계, 국소적으로 유계인 함수족, 국소 유계인 함수열, locally bounded family, locally bounded sequence]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "복소평면의 열린집합 G 위의 복소함수들의 집합이, G 의 점마다 그 점의 어떤 열린 공 위에서 집합의 모든 함수의 절댓값을 한꺼번에 누르는 상수를 갖는 것이다. 콤팩트 부분집합마다 공통의 상계가 있다는 것과 같은 말이다. 정칙함수들의 집합이면 작은 원판 위에서 같은 립시츠 상수를 갖고, 도함수들의 집합도 국소 유계이다."
requires: [locally-uniform-convergence, compact-space, compact-subsets-of-complex-plane, holomorphic-derivatives-and-cauchy-estimates, length-of-path-and-ml-inequality, primitive-and-path-integral, path-in-the-complex-plane, complex-derivative, complex-triangle-inequality, modulus-of-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, open-ball-is-open, limit-of-complex-function, pointwise-convergence, sequence-in-a-space, maximum-of-finite-set, complex-number, complex-field]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.2절 Montel's theorem, Definition 6.2.1, Theorem 6.2.2 의 증명 (p.154), Exercise 6.2.2, Exercise 6.2.4, Exercise 6.2.5 (p.155); 6.1.1 소절 Exercise 6.1.1 (p.149)"
    checked: original
    note: "출처 Definition 6.2.1 의 둘째 문단이 정의의 근거이다. 출처는 열린집합 U 위의 함수들의 집합이 'locally bounded' 라는 것을, U 의 점 p 마다 원판과 M > 0 이 있어 집합의 모든 f 의 그 원판 위의 상한 노름이 M 이하인 것으로 정한다. (1)은 출처 Exercise 6.2.2 의 진술이다. (2)는 출처 Theorem 6.2.2 의 증명의 앞부분에 해당한다. 출처는 원판의 중심 p 와 다른 한 점의 값의 차를 4M/r 배로 누르고, 이 항목은 B(a, r/2) 의 아무 두 점에서 2M/r 배로 누른다. 상수가 다른 것은 출처가 원판의 둘레에서 적분 공식의 분모를 (r/2)² 로 누르고, 이 항목은 z 를 중심으로 하고 반지름이 r/2 인 원판의 코시 부등식을 쓰기 때문이다. (3)은 정규족에 대한 출처 Exercise 6.2.4 와 짝이 되는 진술이고, 확인 질문 '도함수들의 집합이 국소 유계이면 원래의 집합도 국소 유계인가?'는 정규족에 대한 Exercise 6.2.5 a) 와 발상이 같다. 반례 '점마다 유계이지만 국소 유계가 아닌 함수열'은 점마다 유계이지만 고르게 유계가 아닌 실함수열을 묻는 Exercise 6.1.1 과 발상이 같다."
  - ref: qu-univalent-functions
    loc: "1.1절, Theorem 1.1.5 와 그 뒤 문단, p.7"
    checked: original
    note: "용어의 근거이다. 출처는 'locally bounded' 를 따로 정의하지 않고 쓰며, 정리 뒤의 문단에서 모든 f 에 대해 |f| ≤ M 이라는 조건으로 풀어 적는다."
  - ref: isabelle-hol-complex-analysis
    loc: "theorem Montel 의 진술의 가정 bounded, Great_Picard.thy:788"
    checked: original
    note: "출처의 형식 진술은 S 에 드는 콤팩트 집합 K 마다 모든 h 와 K 의 모든 점에서 통하는 상계 B 가 있다는 조건을 가정으로 쓴다. 이 항목의 (1)의 오른쪽 조건이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이며, 콤팩트 부분집합은 [[compact-space]]의 것이다. 복소함수는 [[limit-of-complex-function|복소함수의 극한]], 정칙함수와 도함수 $f'$은 [[complex-derivative|복소 미분]]의 것이다. 사상의 열과 식으로 정한 열은 [[pointwise-convergence|사상의 열과 점별 수렴]], 첨자열과 부분수열은 [[sequence-in-a-space|위상공간의 수열과 수렴]], 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이다. $G$에서 $\mathbb{C}$로의 함수들의 집합을 $G$ 위의 **함수족**(family of functions)이라 한다.

**국소 유계인 함수족.** $G$ 위의 함수족 $\mathcal{F}$가 **국소 유계**(locally bounded)라는 것은 정확히, $G$의 모든 점 $a$에 대하여 $B(a, r) \subseteq G$인 실수 $r > 0$과 실수 $M$이 있어, $\mathcal{F}$의 모든 $f$와 $B(a, r)$의 모든 $z$에서 $|f(z)| \le M$일 때이다. $r$과 $M$은 $a$에 따라 달라도 되지만 $f$에 따라 달라지면 안 된다.

**국소 유계인 함수열.** $(f_n)$이 $G$에서 $\mathbb{C}$로의 사상의 열일 때, $(f_n)$이 **국소 유계**라는 것은 정확히 그 항 전체의 집합 $\{f_n : n \in \mathbb{N}\}$이 국소 유계일 때이다. 곧 $G$의 모든 점 $a$에 대하여 $B(a, r) \subseteq G$인 $r > 0$과 실수 $M$이 있어, 모든 자연수 $n$과 $B(a, r)$의 모든 $z$에서 $|f_n(z)| \le M$일 때이다.

다음이 성립한다. 아래에서 $\mathcal{F}$는 $G$ 위의 함수족이다.

1. (콤팩트 집합으로 판정) $\mathcal{F}$가 국소 유계인 것은 정확히, $\mathbb{C}$의 콤팩트 부분집합이면서 $G$의 부분집합인 모든 $K$에 대하여 실수 $M$이 있어 $\mathcal{F}$의 모든 $f$와 $K$의 모든 $z$에서 $|f(z)| \le M$일 때이다.
2. (**같은 립시츠 상수**) $a$가 복소수, $r$이 양의 실수이고 $B(a, r) \subseteq G$이며, $f : G \to \mathbb{C}$가 정칙함수이고 실수 $M$이 $B(a, r)$의 모든 $z$에서 $|f(z)| \le M$을 만족한다고 하자.
   - (i) $B(a, r/2)$의 모든 $z$에서 $|f'(z)| \le 2M/r$이다.
   - (ii) $B(a, r/2)$의 모든 $z$, $w$에서
     $$
     \begin{aligned}
     &|f(z) - f(w)| \\
     &\quad \le \frac{2M}{r}\,|z - w|
     \end{aligned}
     $$
     이다.
3. (도함수의 족) $\mathcal{F}$가 국소 유계이고 $\mathcal{F}$의 원소가 모두 정칙함수이면, 함수족 $\{f' : f \in \mathcal{F}\}$도 국소 유계이다.
4. (수렴하는 함수열) $(f_n)$이 연속함수 $f_n : G \to \mathbb{C}$의 열이고 어떤 $f : G \to \mathbb{C}$로 국소적으로 고르게 수렴하면, $(f_n)$은 국소 유계이다. 특히 국소적으로 고르게 수렴하는 정칙함수열은 국소 유계이다.
5. (부분족과 제한) $\mathcal{F}$가 국소 유계라 하자.
   - (i) $\mathcal{F}$의 모든 부분집합은 국소 유계이다. 따라서 국소 유계인 함수열의 부분수열은 국소 유계이고, 모든 항이 $\mathcal{F}$의 원소인 함수열은 국소 유계이다.
   - (ii) $U \subseteq G$가 열린집합이면 $U$ 위의 함수족 $\{f|_U : f \in \mathcal{F}\}$는 국소 유계이다.
   - (iii) $\mathcal{H}$도 $G$ 위의 국소 유계인 함수족이면 $\mathcal{F} \cup \mathcal{H}$는 국소 유계이다.
:::

:::english
Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, and moduli those of the entry on the modulus. The metric and topology of $\mathbb{C}$ and open balls $B(a, r)$ are those of the entry on the metric of the complex plane, open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$, and compact subsets are those of the entry on compact spaces. Complex functions are those of the entry on limits of complex functions, and holomorphic functions and derivatives $f'$ are those of the entry on the complex derivative. Sequences of maps and sequences defined by a formula are those of the entry on pointwise convergence, index sequences and subsequences those of the entry on sequences in a topological space, and locally uniform convergence that of the entry on locally uniform convergence.

Below, $G$ is an open set of $(\mathbb{C}, d)$. A set of functions from $G$ to $\mathbb{C}$ is called a **family of functions** on $G$.

**Locally bounded families.** A family of functions $\mathcal{F}$ on $G$ is **locally bounded** exactly when for every point $a$ of $G$ there are a real $r > 0$ with $B(a, r) \subseteq G$ and a real $M$ such that $|f(z)| \le M$ for all $f$ in $\mathcal{F}$ and all $z$ in $B(a, r)$. Here $r$ and $M$ may depend on $a$ but not on $f$.

**Locally bounded sequences.** For a sequence $(f_n)$ of maps from $G$ to $\mathbb{C}$, $(f_n)$ is **locally bounded** exactly when the set $\{f_n : n \in \mathbb{N}\}$ of all its terms is locally bounded. That is, for every point $a$ of $G$ there are $r > 0$ with $B(a, r) \subseteq G$ and a real $M$ such that $|f_n(z)| \le M$ for all natural numbers $n$ and all $z$ in $B(a, r)$.

The following hold. Below, $\mathcal{F}$ is a family of functions on $G$.

1. (Test by compact sets) $\mathcal{F}$ is locally bounded exactly when for every $K$ that is a compact subset of $\mathbb{C}$ and a subset of $G$ there is a real $M$ such that $|f(z)| \le M$ for all $f$ in $\mathcal{F}$ and all $z$ in $K$.
2. (**A common Lipschitz constant**) Let $a$ be a complex number and $r$ a positive real with $B(a, r) \subseteq G$, let $f : G \to \mathbb{C}$ be holomorphic, and let the real $M$ satisfy $|f(z)| \le M$ for all $z$ in $B(a, r)$.
   - (i) $|f'(z)| \le 2M/r$ for all $z$ in $B(a, r/2)$.
   - (ii) For all $z$, $w$ in $B(a, r/2)$,
     $$
     \begin{aligned}
     &|f(z) - f(w)| \\
     &\quad \le \frac{2M}{r}\,|z - w|.
     \end{aligned}
     $$
3. (The family of derivatives) If $\mathcal{F}$ is locally bounded and all elements of $\mathcal{F}$ are holomorphic, then the family $\{f' : f \in \mathcal{F}\}$ is locally bounded.
4. (Convergent sequences) If $(f_n)$ is a sequence of continuous functions $f_n : G \to \mathbb{C}$ that converges locally uniformly to some $f : G \to \mathbb{C}$, then $(f_n)$ is locally bounded. In particular, a locally uniformly convergent sequence of holomorphic functions is locally bounded.
5. (Subfamilies and restrictions) Let $\mathcal{F}$ be locally bounded.
   - (i) Every subset of $\mathcal{F}$ is locally bounded. Hence a subsequence of a locally bounded sequence is locally bounded, and a sequence all of whose terms are elements of $\mathcal{F}$ is locally bounded.
   - (ii) If $U \subseteq G$ is an open set, then the family $\{f|_U : f \in \mathcal{F}\}$ on $U$ is locally bounded.
   - (iii) If $\mathcal{H}$ is also a locally bounded family of functions on $G$, then $\mathcal{F} \cup \mathcal{H}$ is locally bounded.
:::

## 직관

함수 하나가 유계인지가 아니라, 함수 여러 개를 상수 하나로 한꺼번에 누를 수 있는지를 묻는 말입니다. 다만 $G$ 전체에서 통하는 상수를 요구하지는 않습니다. 점마다 그 둘레의 작은 원판 하나에서 통하면 되고, 상수는 원판마다 달라도 됩니다. (1)에 의해 이것은 콤팩트 집합마다 상수 하나가 통한다는 말과 같습니다.

정칙함수에서는 이 조건이 겉보기보다 강합니다. 코시 부등식은 값의 상계를 도함수의 상계로 바꾸어 줍니다. 그래서 원판 $B(a, r)$에서 모든 함수의 절댓값이 $M$ 이하이면, 반으로 줄인 원판 $B(a, r/2)$에서는 모든 함수가 같은 상수 $2M/r$로 천천히 변합니다. 한 점에서 두 함수의 값이 가까우면 그 근처에서도 가깝다는 말을 함수마다 따로 하지 않고 한꺼번에 할 수 있게 됩니다.

반지름을 줄이는 것은 필요합니다. $z$가 $B(a, r)$의 둘레에 가까우면 $z$ 둘레에 남는 자리가 작아져서 코시 부등식의 분모가 작아집니다.

## 증명

"콤팩트 (n)"은 [[compact-space]]의 번호이고, "국소 (n)"은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 번호입니다.

:::idea
(1)은 공통의 상계가 있는 부분집합들이 두 집합의 합집합에 닫혀 있다는 것을 쓴다. (2)는 $B(a, r/2)$의 점 $z$마다 $B(z, r/2)$가 $B(a, r)$에 든다는 것과 코시 부등식이고, (ii)는 $f'$을 선분을 따라 적분한 것이다. (4)는 큰 번호의 $f_n$을 극한 $f$로 누르고 나머지 유한 개를 따로 누른다.
:::

:::hint
(1)에서 $\mathcal{F}$의 모든 $f$에 통하는 상계가 있는 $G$의 부분집합 $S$ 전체의 집합족을 생각하세요. 어느 상계인지 정하지 않아도 됩니다.
:::

:::proof
**1의 증명.** $\mathcal{F}$가 국소 유계라 하고, $K \subseteq G$를 $\mathbb{C}$의 콤팩트 부분집합이라 하자. $G$의 부분집합 $S$ 가운데 "실수 $M$이 있어 $\mathcal{F}$의 모든 $f$와 $S$의 모든 $z$에서 $|f(z)| \le M$이다"를 만족하는 것 전체의 집합족을 $\mathcal{K}$라 하자. $\emptyset \in \mathcal{K}$이다($M = 0$이면 되고, 점이 없으므로 조건은 공허하게 참이다). $S$, $T \in \mathcal{K}$이고 $M_1$, $M_2$가 각각의 상계이면 $\max\{M_1, M_2\}$는 $S \cup T$에서 통하므로 $S \cup T \in \mathcal{K}$이다. 따라서 $\mathcal{K}$는 콤팩트 (1)의 가정을 만족한다.

$\mathcal{K}$의 원소 가운데 $(\mathbb{C}, d)$의 열린집합인 것 전체의 집합족을 $\mathcal{V}$라 하자. $a \in K$이면 $a \in G$이므로 정의의 $r$과 $M$이 있고, $B(a, r)$는 [[open-ball-is-open|열린 공은 열린집합]]의 (1)에 의해 열린집합이므로 $B(a, r) \in \mathcal{V}$이다. 따라서 $K \subseteq \bigcup \mathcal{V}$이다. 콤팩트 (3)에 의해 $K \subseteq \bigcup \mathcal{E}$인 $\mathcal{V}$의 유한 부분족 $\mathcal{E}$가 있고, 콤팩트 (1)의 (i)에 의해 $\bigcup \mathcal{E} \in \mathcal{K}$이다. $\bigcup \mathcal{E}$에서 통하는 상계는 그 부분집합 $K$에서도 통한다.

거꾸로 오른쪽 조건이 성립한다고 하자. $a \in G$이면 $B(a, 2r) \subseteq G$인 $r > 0$이 있다. $K = \{z \in \mathbb{C} : |z - a| \le r\}$는 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)에 의해 콤팩트이고 $B(a, r) \subseteq K \subseteq B(a, 2r) \subseteq G$이다. $K$에서 통하는 $M$은 $B(a, r)$에서도 통하므로 $\mathcal{F}$는 국소 유계이다.

**2의 증명.** (i) $z \in B(a, r/2)$라 하자. $u \in B(z, r/2)$이면 $|u - a| \le |u - z| + |z - a| < r/2 + r/2 = r$이므로 $B(z, r/2) \subseteq B(a, r) \subseteq G$이고, $B(z, r/2)$의 모든 $u$에서 $|f(u)| \le M$이다. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (4)를 중심 $z$, 반지름 $r/2$, $n = 1$로 쓰면 $|f'(z)| \le M/(r/2) = 2M/r$이다.

(ii) $z, w \in B(a, r/2)$라 하자. [[path-in-the-complex-plane|경로]]의 (2)에 의해 $w$에서 $z$로 가는 선분 경로 $\sigma_{w,z}$의 상은 $B(a, r/2)$의 부분집합이다. $f'$은 [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 연속이고, $f$는 $f'$의 복소 원시함수이므로 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (2)의 (i)에 의해
$$
f(z) - f(w) = \int_{\sigma_{w,z}} f'
$$
이다. (i)에 의해 $\sigma_{w,z}$의 상에서 $|f'| \le 2M/r$이므로, [[length-of-path-and-ml-inequality|경로의 길이와 적분의 어림]]의 (2)의 (i)과 (1)에 의해 오른쪽의 절댓값은 $(2M/r)\,\ell(\sigma_{w,z}) = (2M/r)|z - w|$ 이하이다.

**3의 증명.** $a \in G$이고 $r$과 $M$이 $\mathcal{F}$의 정의의 것이라 하자. $B(a, r/2) \subseteq G$이고, (2)의 (i)에 의해 $\mathcal{F}$의 모든 $f$와 $B(a, r/2)$의 모든 $z$에서 $|f'(z)| \le 2M/r$이다.

**4의 증명.** (1)의 오른쪽 조건을 보인다. $K \subseteq G$를 $\mathbb{C}$의 콤팩트 부분집합이라 하자. $K = \emptyset$이면 $M = 0$으로 된다. $K \ne \emptyset$이라 하자. 국소 (3)에 의해 $f$는 연속이고, 국소 (2)에 의해 $(f_n)$은 $K$ 위에서 $f|_K$로 고르게 수렴한다. 따라서 자연수 $N$이 있어 $n \ge N$인 모든 $n$과 $K$의 모든 $z$에서 $|f_n(z) - f(z)| < 1$이다.

[[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (ii)에 의해 $K$ 위에서 $|f|$는 최댓값 $m_0$을 갖고, $1 \le n \le N$인 $n$마다 $|f_n|$은 최댓값 $m_n$을 갖는다. 최댓값은 하나로 정해지는 수이므로 $\{m_0 + 1, m_1, \dots, m_N\}$은 정해진 유한집합이고, [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1)에 의해 최댓값 $M$을 갖는다. $z \in K$라 하자. $n \le N$이면 $|f_n(z)| \le m_n \le M$이고, $n > N$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해 $|f_n(z)| \le |f(z)| + |f_n(z) - f(z)| \le m_0 + 1 \le M$이다. 따라서 (1)에 의해 $(f_n)$은 국소 유계이다. 정칙함수는 [[complex-derivative|복소 미분]]의 (3)에 의해 연속이므로 마지막 문장이 나온다.

**5의 증명.** (i) 점 $a$에서 $\mathcal{F}$에 통하는 $r$과 $M$은 부분집합에도 통한다. 부분수열의 항 전체의 집합은 원래 열의 항 전체의 집합의 부분집합이고, 모든 항이 $\mathcal{F}$의 원소인 열의 항 전체의 집합은 $\mathcal{F}$의 부분집합이다.

(ii) $a \in U$라 하자. $\mathcal{F}$에 통하는 $r_1$, $M$과 $B(a, r_2) \subseteq U$인 $r_2 > 0$을 잡고 $r = \min\{r_1, r_2\}$로 두면 $B(a, r) \subseteq U$이고 $B(a, r)$에서 $M$이 통한다.

(iii) $a \in G$에서 $\mathcal{F}$에 통하는 $r_1$, $M_1$과 $\mathcal{H}$에 통하는 $r_2$, $M_2$를 잡으면 $\min\{r_1, r_2\}$와 $\max\{M_1, M_2\}$가 $\mathcal{F} \cup \mathcal{H}$에 통한다.
:::

## 예시와 반례

:::example[국소 유계이지만 상수 하나로는 누를 수 없는 함수족]
$G = B(0, 1)$에서 $|c| \ge 1$인 복소수 $c$마다 $f_c(z) = 1/(z - c)$로 정한 정칙함수들의 함수족 $\mathcal{F}$를 봅시다. $a \in G$이고 $r = (1 - |a|)/2$로 두면, $B(a, r)$의 점 $z$에서 $|z| < |a| + r = 1 - r$이므로
$$
|z - c| \ge |c| - |z| > 1 - (1 - r) = r
$$
이고 $|f_c(z)| < 1/r$입니다. $r$은 $c$와 상관없으므로 $\mathcal{F}$는 국소 유계입니다. 그러나 $G$ 전체에서 통하는 상수는 없습니다. $f_1(\iota(t)) = -1/(1 - t)$의 절댓값은 $t$가 $1$에 가까워지면 얼마든지 커집니다.
:::

:::example[(4)의 역은 성립하지 않는다]
$G = \mathbb{C}$에서 $f_n(z) = (-1)^n$인 상수함수의 열은 국소 유계입니다. 모든 점에서 절댓값이 $1$입니다. 그러나 이 열은 어느 점에서도 수렴하지 않습니다. 국소 유계는 수렴을 말해 주지 않고, 값이 달아나지 않는다는 것만 말해 줍니다.
:::

:::counterexample[점마다 유계이지만 국소 유계가 아닌 함수열]
$G = \mathbb{C}$에서 $g_n(z) = n^2|z| / (1 + n^3|z|^2)$로 정한 (실수값을 $\iota$로 옮긴) 연속함수의 열을 봅시다. $g_n(0) = 0$이고, $z \ne 0$이면 분모가 $n^3|z|^2$보다 크므로 $g_n(z) < 1/(n|z|) \le 1/|z|$입니다. 그래서 점 $z$를 고정하면 $(g_n(z))$는 유계입니다. 그러나 $|z| = n^{-3/2}$이면 $n^3|z|^2 = 1$이므로 $g_n(z) = n^{1/2}/2$입니다. $r > 0$이 얼마나 작아도 큰 $n$에서는 $n^{-3/2} < r$이므로, $B(0, r)$에서 모든 $g_n$에 통하는 상수가 없습니다. 이 함수열은 $0$에서 정의의 조건이 깨지고 국소 유계가 아닙니다.
:::

## 확인 질문

:::check[원소가 유한 개인 연속함수의 함수족은 국소 유계인가?]
그렇습니다. 연속함수 $f$ 하나는 점 $a$마다 $|f(z) - f(a)| < 1$인 $B(a, r)$를 가지므로 거기서 $|f(z)| \le |f(a)| + 1$이고, $\{f\}$는 국소 유계입니다. (5)의 (iii)을 되풀이해 쓰면 원소가 유한 개일 때도 국소 유계입니다. 함수가 하나도 없는 함수족 $\emptyset$도 국소 유계입니다. $a$마다 $B(a, r) \subseteq G$인 $r$과 $M = 0$이 조건을 공허하게 만족합니다.
:::

:::check[도함수들의 집합이 국소 유계이면 원래의 집합도 국소 유계인가?]
그렇지 않을 수 있습니다. 상수함수 $f_n(z) = n$의 도함수는 모두 영함수이므로 도함수들의 집합은 국소 유계입니다. 그러나 $(f_n)$은 어느 점에서도 유계가 아닙니다. 도함수는 값이 얼마나 변하는지만 말해 주므로, 값이 어디쯤인지는 따로 알아야 합니다.
:::

:::check[(2)의 (ii)를 $B(a, r/2)$ 대신 $B(a, r)$의 모든 두 점으로 넓힐 수 있는가?]
같은 상수 $2M/r$로는 넓힐 수 없습니다. $G = B(0, 1)$, $a = 0$, $r = 1$에서 $f_n(z) = z^n$은 $M = 1$로 눌리므로 상수는 $2$입니다. 그런데 $n$이 크면 $f_n'(z) = nz^{n-1}$은 $1$에 가까운 점에서 $2$보다 큽니다. 실제로 $n = 5$에서 $z = 0.9$, $w = 0.8$이면 $|z - w| = 0.1$이고 $|f_5(z) - f_5(w)| = 0.59049 - 0.32768 = 0.26281$이어서 $2|z - w| = 0.2$보다 큽니다.
:::
