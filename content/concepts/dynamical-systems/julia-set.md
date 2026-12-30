---
title: 줄리아 집합
title_en: The Julia Set of z²+c
aliases: [z²+c 의 줄리아 집합, 쥘리아 집합, Julia set, 끌어당기는 주기 궤도와 줄리아 집합]
kind: definition
field: dynamical-systems
msc: ["37F10", "30D05"]
level: undergrad
summary: "z²+c 의 채워진 줄리아 집합의 경계를 줄리아 집합이라 한다. 반복해도 유계로 남는 점과 끝없이 멀어지는 점이 가까이 붙어 있는 곳이다. 이 집합이 공집합이 아닌 콤팩트 집합이고 함수와 역상으로 자기 자신에 옮겨짐을 보이고, 정규족으로 정하는 방법과의 관계, 주기 궤도의 곱셈인자와의 관계를 증명한다."
requires: [filled-julia-set, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, interior-and-closure, boundary, compact-space, iterates-of-a-map, periodic-point-of-a-map, complex-derivative, finite-products-in-a-commutative-ring, locally-bounded-family, montel-theorem, attracting-periodic-orbits, boundary-closure-and-cluster-points, complex-derivative-rules, closed-subset-of-compact, zero-derivative-on-a-region, connected-space, open-mapping-theorem, nth-roots-of-complex-numbers, cantor-intersection-theorem, bernoulli-inequality, archimedean-property, holomorphic-derivatives-and-cauchy-estimates, geometric-sequence-limit, mathematical-induction, monotone-convergence-theorem]
sources:
  - ref: milnor-one-complex-variable
    loc: "§3 의 줄리아 집합의 정의, squaring map 의 예, 3.1 Lemma (PDF p.16, 절 안의 쪽 3-1); §3 의 multiplier 의 정의와 3.3 Theorem (PDF p.19, 절 안의 쪽 3-4); 3.4 Lemma, 3.5 Lemma (PDF p.20, 절 안의 쪽 3-5); §17, 17.1 Lemma (PDF p.86, 절 안의 쪽 17-1); §5 Example 2: the Interval (PDF p.29, 절 안의 쪽 5-1)"
    checked: original
    note: "출처는 리만 곡면에서 자신으로 가는 정칙인 사상에 대하여, 반복들이 정규족이 되는 근방을 하나도 갖지 않는 점 전체를 Julia set 으로 정하고, 다항함수에서는 그것이 filled Julia set 의 경계와 같다는 것을 17.1 에서 보인다. 이 항목은 거꾸로 경계를 정의로 삼는다. 출처의 정규족은 무한대로 고르게 가는 열도 허락하고, 이 사이트의 정규족은 복소수 값의 함수로 수렴하는 열만 허락한다. 그래서 (2)는 채워진 줄리아 집합 안의 점에서만 두 말을 잇는다. 역상과 상으로 자기 자신에 옮겨진다는 것은 출처 3.1 이고, 끌어당기는 주기 궤도와 밀어내는 주기 궤도의 자리는 출처 3.3 에 해당한다. 출처는 밀어내는 쪽을 미분계수가 한없이 커진다는 것으로 보이고, (5)의 (iii)의 증명도 같은 생각을 코시 부등식으로 쓴다. 곱셈인자의 절댓값이 1 인 고정점의 반례는 출처의 3.4 Lemma 가 말하는 parabolic 인 점의 한 경우이다. 줄리아 집합이 공집합이 아니라는 것은 출처의 3.5 이다."
  - ref: fornaess-complex-dynamics
    loc: "1장, Exercise 1.6 (p.4), 줄리아 집합의 정의 (p.5), Theorem 1.9 (pp.5–6), Theorem 1.12 (p.6)"
    checked: original
    note: "출처는 차수가 2 이상인 다항함수의 줄리아 집합을 정규족으로 정하고, 공집합이 아니라는 것(Theorem 1.9)과 completely invariant 하다는 것(Theorem 1.12)을 증명한다. (1)의 진술과 같은 내용이고, 증명은 경계의 정의에서 출발하므로 다르다. 예시 '$f_c$의 고정점의 곱셈인자'의 계산은 출처의 Exercise 1.6 이 시키는 것이다. 그 문제는 c 가 1/4 이 아니면 밀어내는 고정점이 언제나 있다는 것도 보이라고 한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
함수 $f_c(z) = z^2 + c$와 채워진 줄리아 집합 $\mathrm{K}_c$는 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 위상과 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 내부 $\operatorname{Int} A$는 [[interior-and-closure|내부와 폐포]], 경계 $\partial A$는 [[boundary|경계]], 콤팩트 부분집합은 [[compact-space]]의 것이다. 반복 $f^n$은 [[iterates-of-a-map|함수의 반복과 궤도]], 주기 $n$인 점과 주기 궤도는 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이다. 도함수는 [[complex-derivative|복소 미분]], 여러 복소수의 곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]], 국소 유계인 함수열은 [[locally-bounded-family|국소 유계인 함수족]], 정규족은 [[montel-theorem|몽텔 정리]]의 것이다.

**줄리아 집합.** 복소수 $c$에 대하여
$$
\mathrm{J}_c = \partial \mathrm{K}_c
$$
를 $f_c$의 **줄리아 집합**(Julia set)이라 한다.

**곱셈인자.** $O$가 $f_c$의 주기 $n$인 주기 궤도이면, 아래 (5)의 (i)에 의해 $(f_c^n)'(p)$는 $O$의 모든 점 $p$에서 같은 복소수이다. 이 수를 $O$의 **곱셈인자**(multiplier)라 한다. 곱셈인자의 절댓값이 $1$보다 작으면 $O$가 **끌어당긴다**(attracting)고 하고, $1$보다 크면 **밀어낸다**(repelling)고 한다. 이 말은 $f_c$의 주기 궤도에만 쓰며, 구간 위의 함수에 대한 [[attracting-periodic-orbits|끌어당기는 주기 궤도]]의 정의와 따로 정한 것이다.

다음이 성립한다. 아래에서 $c$는 복소수이고 $n$은 자연수이다.

1. (기본 성질) $\mathrm{J}_c$는 공집합이 아닌 콤팩트 집합이고 $\mathrm{J}_c \subseteq \mathrm{K}_c$이며 $\mathrm{K}_c = \operatorname{Int} \mathrm{K}_c \cup \mathrm{J}_c$이다. 복소수 $z$에 대하여 $z \in \mathrm{J}_c$인 것은 정확히 $f_c(z) \in \mathrm{J}_c$일 때이다. 또 $f_c(\mathrm{J}_c) = \mathrm{J}_c$이고, $z \in \mathrm{J}_c$이면 $-z \in \mathrm{J}_c$이다.
2. (점으로 읽기와 정규족)
   - (i) $z \in \mathrm{K}_c$라 하자. $z \in \mathrm{J}_c$인 것은 정확히, 모든 실수 $r > 0$에 대하여 $B(z, r)$가 $\mathrm{K}_c$에 들지 않는 점을 가질 때이다.
   - (ii) $U$가 $\mathbb{C}$의 열린집합이면 다음 셋은 서로 같은 말이다. (a) $U \subseteq \mathrm{K}_c$이다. (b) $n$번째 항이 $f_c^n|_U$인 함수열이 국소 유계이다. (c) 함수족 $\{f_c^n|_U : n \in \mathbb{N}\}$이 정규족이다.
3. (밖에서는 한꺼번에 멀어진다) $L$이 $\mathbb{C}$의 콤팩트 부분집합이고 $L \cap \mathrm{K}_c = \emptyset$이면, 모든 실수 $M$에 대하여 자연수 $N$이 있어 $n \ge N$인 모든 자연수 $n$과 $L$의 모든 $z$에서 $|f_c^n(z)| > M$이다.
4. (두 예) $\mathrm{J}_0 = \{z \in \mathbb{C} : |z| = 1\}$이고, $\mathrm{J}_{-2} = \mathrm{K}_{-2} = \{\iota(t) : t \in \mathbb{R},\ -2 \le t \le 2\}$이다.
5. (주기 궤도의 자리) $O$가 $f_c$의 주기 $n$인 주기 궤도라 하자.
   - (i) $O$의 모든 점 $p$에서
     $$
     \begin{aligned}
     &(f_c^n)'(p) \\
     &\quad = 2^n\, p\, f_c(p) \cdots f_c^{n-1}(p)
     \end{aligned}
     $$
     이고, 이 수는 $O$의 어느 점 $p$에서나 같다.
   - (ii) $O$가 끌어당기면 $O \subseteq \operatorname{Int} \mathrm{K}_c$이다.
   - (iii) $O$가 밀어내면 $O \subseteq \mathrm{J}_c$이다.
:::

:::english
The function $f_c(z) = z^2 + c$ and the filled Julia set $\mathrm{K}_c$ are those of the entry on the filled Julia set of $z^2 + c$. Complex numbers, the operations of the field $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers, and moduli are those of the entries of those names. The topology of $\mathbb{C}$ and open balls $B(a, r)$ are those of the entry on the metric of the complex plane; interiors $\operatorname{Int} A$, boundaries $\partial A$ and compact subsets are those of the entries on interior and closure, the boundary, and compact spaces. Iterates $f^n$ are those of the entry on iterates and orbits of a map, and points of period $n$ and periodic orbits those of the entry on periodic points and least periods. Derivatives are those of the entry on the complex derivative, products of several complex numbers those of the entry on finite products in a commutative ring, locally bounded sequences of functions those of the entry on locally bounded families, and normal families those of the entry on Montel's theorem.

**The Julia set.** For a complex number $c$, the set
$$
\mathrm{J}_c = \partial \mathrm{K}_c
$$
is called the **Julia set** of $f_c$.

**Multipliers.** If $O$ is a periodic orbit of period $n$ of $f_c$, then by (5)(i) below $(f_c^n)'(p)$ is the same complex number at every point $p$ of $O$. This number is called the **multiplier** of $O$. If the modulus of the multiplier is less than $1$, we say that $O$ is **attracting**, and if it is greater than $1$, that $O$ is **repelling**. These words are used only for periodic orbits of $f_c$ and are defined separately from attracting periodic orbits of functions on an interval.

The following hold. Below, $c$ is a complex number and $n$ is a natural number.

1. (Basic properties) $\mathrm{J}_c$ is a nonempty compact set, $\mathrm{J}_c \subseteq \mathrm{K}_c$, and $\mathrm{K}_c = \operatorname{Int} \mathrm{K}_c \cup \mathrm{J}_c$. For a complex number $z$, $z \in \mathrm{J}_c$ exactly when $f_c(z) \in \mathrm{J}_c$. Also $f_c(\mathrm{J}_c) = \mathrm{J}_c$, and if $z \in \mathrm{J}_c$, then $-z \in \mathrm{J}_c$.
2. (Pointwise reading and normal families)
   - (i) Let $z \in \mathrm{K}_c$. Then $z \in \mathrm{J}_c$ exactly when, for every real $r > 0$, the ball $B(z, r)$ has a point not in $\mathrm{K}_c$.
   - (ii) If $U$ is an open subset of $\mathbb{C}$, the following three are equivalent. (a) $U \subseteq \mathrm{K}_c$. (b) The sequence of functions whose $n$th term is $f_c^n|_U$ is locally bounded. (c) The family $\{f_c^n|_U : n \in \mathbb{N}\}$ is a normal family.
3. (Outside, points recede together) If $L$ is a compact subset of $\mathbb{C}$ with $L \cap \mathrm{K}_c = \emptyset$, then for every real $M$ there is a natural number $N$ such that $|f_c^n(z)| > M$ for every natural number $n \ge N$ and every $z$ in $L$.
4. (Two examples) $\mathrm{J}_0 = \{z \in \mathbb{C} : |z| = 1\}$, and $\mathrm{J}_{-2} = \mathrm{K}_{-2} = \{\iota(t) : t \in \mathbb{R},\ -2 \le t \le 2\}$.
5. (Where periodic orbits lie) Let $O$ be a periodic orbit of period $n$ of $f_c$.
   - (i) At every point $p$ of $O$,
     $$
     \begin{aligned}
     &(f_c^n)'(p) \\
     &\quad = 2^n\, p\, f_c(p) \cdots f_c^{n-1}(p),
     \end{aligned}
     $$
     and this number is the same at every point $p$ of $O$.
   - (ii) If $O$ is attracting, then $O \subseteq \operatorname{Int} \mathrm{K}_c$.
   - (iii) If $O$ is repelling, then $O \subseteq \mathrm{J}_c$.
:::

## 직관

평면의 점은 $f_c$를 되풀이할 때의 운명에 따라 둘로 나뉩니다. 하나는 유계로 남는 점이고 다른 하나는 끝없이 멀어지는 점입니다. 줄리아 집합은 두 운명의 경계선입니다. $\mathrm{J}_c$의 점 자신은 유계로 남지만, 아무리 가까이 보아도 곁에 멀어지는 점이 있습니다. 출발점을 아주 조금 잘못 재면 결과가 전혀 달라지는 곳인 셈입니다.

(3)은 $\mathrm{K}_c$ 밖에서 일어나는 일이 점마다 따로 일어나지 않는다고 말합니다. $\mathrm{K}_c$에서 떨어진 콤팩트 집합을 하나 잡으면, 그 점들은 같은 횟수 안에 모두 큰 원 밖으로 나갑니다.

줄리아 집합을 정규족으로 정하는 책이 많습니다. "어느 근방에서도 반복들의 열이 정규족이 아닌 점"이라는 정의입니다. 그런 책의 정규족은 값이 무한대로 고르게 멀어지는 함수열도 허락하므로, $\mathrm{K}_c$ 밖의 점에서는 반복들이 정규족입니다. [[montel-theorem|몽텔 정리]]에서 정한 이 사이트의 정규족은 복소수 값의 함수로 수렴하는 것만 허락하므로 $\mathrm{K}_c$ 밖에서는 그렇지 않습니다. 그래서 이 항목은 경계를 정의로 삼았습니다. $\mathrm{K}_c$의 점에서는 두 뜻의 차이가 문제를 일으키지 않고, (2)가 그 관계를 말해 줍니다.

(5)는 곱셈인자의 절댓값이 $1$이 아닐 때 주기점이 $\mathrm{K}_c$의 안쪽에 있는지 경계에 있는지를 미분계수로 가려냅니다. 끌어당기는 궤도 가까이의 점은 궤도로 빨려 들어가므로 유계이고, 밀어내는 궤도의 점은 안쪽에 있을 수 없습니다. 안쪽에 있다면 반복들의 크기가 눌려 있어 미분계수도 눌려야 하는데, 한 바퀴 돌 때마다 미분계수에 절댓값이 $1$보다 큰 곱셈인자가 거듭 곱해지기 때문입니다.

## 성질의 증명

$f_c$를 $f$로 쓰고, $\rho$를 $2 < \rho$이고 $|c| < \rho$인 실수라 한다. "채워진 (n)"은 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]]의 번호이고, "경계 (n)"은 [[boundary-closure-and-cluster-points|경계·폐포·집적점의 관계]]의 번호이다. $f$와 모든 $f^n$은 정칙함수이고 연속이다([[complex-derivative-rules|복소 미분의 법칙]]의 (4), (5)와 [[iterates-of-a-map|함수의 반복과 궤도]]의 (3)).

:::proof
**1의 증명.** $\mathrm{K}_c$는 콤팩트이므로(채워진 (2)) 닫힌집합이고, 경계 (4), (5), (6)에 의해 $\mathrm{J}_c$는 닫힌집합이며 $\mathrm{J}_c \subseteq \mathrm{K}_c = \operatorname{Int} \mathrm{K}_c \cup \mathrm{J}_c$이고 $\operatorname{Int} \mathrm{K}_c \cap \mathrm{J}_c = \emptyset$이다. 콤팩트 집합의 닫힌 부분집합이므로 $\mathrm{J}_c$는 콤팩트이다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)).

$\mathrm{J}_c = \emptyset$이라 하자. 경계 (6)에 의해 $\mathrm{K}_c$는 열린집합이면서 닫힌집합이다. $\mathbb{C}$는 연결이므로([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)) [[connected-space|연결공간]]의 (1)에 의해 $\mathrm{K}_c$는 $\emptyset$이거나 $\mathbb{C}$이다. 그러나 $\mathrm{K}_c \ne \emptyset$이고(채워진 (3)) $\mathrm{K}_c$는 유계이므로 모순이다.

$z \in \mathrm{J}_c$라 하자. $z \in \mathrm{K}_c$이므로 $f(z) \in \mathrm{K}_c$이다(채워진 (3)의 (i)). $f(z) \in \operatorname{Int} \mathrm{K}_c$라면 $\{w : f(w) \in \operatorname{Int} \mathrm{K}_c\}$는 $z$를 원소로 갖는 열린집합이고, 채워진 (3)의 (i)에 의해 $\mathrm{K}_c$의 부분집합이므로 $z \in \operatorname{Int} \mathrm{K}_c$가 되어 모순이다. 따라서 $f(z) \in \mathrm{J}_c$이다.

거꾸로 $f(z) \in \mathrm{J}_c$라 하자. $f(z) \in \mathrm{K}_c$이므로 $z \in \mathrm{K}_c$이다. $z \in \operatorname{Int} \mathrm{K}_c$라면, $f$는 상수함수가 아닌 정칙함수이므로 [[open-mapping-theorem|열린 사상 정리]]의 (3)의 (ii)에 의해 $f(\operatorname{Int} \mathrm{K}_c)$는 열린집합이고, 이것은 $\mathrm{K}_c$의 부분집합이면서 $f(z)$를 원소로 갖는다. 그러면 $f(z) \in \operatorname{Int} \mathrm{K}_c$가 되어 모순이다. 따라서 $z \in \mathrm{J}_c$이다.

방금 보인 것에서 $f(\mathrm{J}_c) \subseteq \mathrm{J}_c$이다. $w \in \mathrm{J}_c$이면 $z^2 = w - c$인 $z$가 있고([[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (3)) $f(z) = w \in \mathrm{J}_c$이므로 $z \in \mathrm{J}_c$이다. 따라서 $f(\mathrm{J}_c) = \mathrm{J}_c$이다. $z \in \mathrm{J}_c$이면 $f(-z) = f(z) \in \mathrm{J}_c$이므로 $-z \in \mathrm{J}_c$이다.

**2의 증명.** (i) $z \in \mathrm{K}_c$일 때 (1)에 의해 $z \in \mathrm{J}_c$인 것은 정확히 $z \notin \operatorname{Int} \mathrm{K}_c$일 때이다. 이것은 정확히 $B(z, r) \subseteq \mathrm{K}_c$인 $r > 0$이 없을 때이다.

(ii) (a)가 성립하면 채워진 (2)의 (ii)에 의해 $U$의 모든 점에서 $|f^n(z)| < \rho$이므로 (b)가 성립한다. (b)가 성립하면 $U$의 모든 점 $z$에 대하여 모든 자연수 $n$에서 $|f^n(z)| \le M$인 실수 $M$이 있으므로 $z \in \mathrm{K}_c$이고 (a)가 성립한다. (b)와 (c)가 같은 말이라는 것은 [[montel-theorem|몽텔 정리]]의 (2)의 (ii)이다.

**3의 증명.** $D_m = \{z : |f^m(z)| < \rho\}$로 두고 자연수 $m$에 대하여 $L_m = L \cap \overline{D_m}$이라 하자. 채워진 (2)의 (i)에 의해 $(L_m)$은 감소하고, 각 $L_m$은 콤팩트이다([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)). 채워진 (2)의 (ii)에 의해 모든 $\overline{D_m}$의 교집합은 $\mathrm{K}_c$이고 $\overline{D_1} \subseteq D_0 \subseteq \overline{D_0}$이므로, 모든 자연수 $m$에 대한 $L_m$의 교집합은 $L \cap \mathrm{K}_c = \emptyset$이다. 모든 $L_m$이 공집합이 아니라면 [[cantor-intersection-theorem|칸토어 교집합 정리]]의 (3)에 어긋나므로, $L_m = \emptyset$인 자연수 $m$이 있다.

그러면 $L$의 모든 $z$에서 $|f^m(z)| \ge \rho$이고, 채워진 (1)에 의해 모든 정수 $k \ge 0$에서 $|f^{m+k}(z)| \ge (\rho - 1)^k\rho$이다. $\rho - 1 > 1$이므로 [[bernoulli-inequality|베르누이 부등식]]과 [[archimedean-property|아르키메데스 성질]]에 의해 $k \ge k_0$이면 $(\rho - 1)^k \rho > M$인 $k_0$이 있다. $N = m + k_0$으로 두면 된다.

**4의 증명.** $\mathrm{K}_0 = C(0, 1)$이다(채워진 (7)). $|z| < 1$이면 $B(z, 1 - |z|) \subseteq C(0, 1)$이므로 $z \notin \mathrm{J}_0$이다. $|z| = 1$이면 모든 $r > 0$에 대하여 $B(z, r)$는 $1$보다 절댓값이 큰 점 $(1 + \frac r2)z$를 갖는다. (2)의 (i)에 의해 $z \in \mathrm{J}_0$이다. $c = -2$이면 $\mathrm{K}_{-2}$의 점은 모두 실수이고, $z \in \mathrm{K}_{-2}$와 $r > 0$에 대하여 $z + \frac r2 i$는 실수가 아닌 $B(z, r)$의 점이다. (2)의 (i)에 의해 $\mathrm{K}_{-2} \subseteq \mathrm{J}_{-2}$이다.

**5의 증명.** (i) $f'(z) = 2z$이다. [[complex-derivative-rules|복소 미분의 법칙]]의 (5)에 의해 모든 자연수 $k$에서 $(f^{k+1})'(z) = f'(f^k(z))\,(f^k)'(z) = 2f^k(z)\,(f^k)'(z)$이므로, 귀납법과 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (2)에 의해 모든 복소수 $z$에서 $(f^n)'(z) = 2^n z f(z) \cdots f^{n-1}(z)$이다. $p \in O$이면 $f^n(p) = p$이므로
$$
\begin{aligned}
&(f^n)'(f(p)) \\
&\quad = 2^n f(p) \cdots f^{n-1}(p)\, f^n(p) \\
&\quad = 2^n p\, f(p) \cdots f^{n-1}(p) \\
&\quad = (f^n)'(p)
\end{aligned}
$$
이다. 가운데 등호는 같은 항목의 (2), (4)와 곱셈의 교환법칙에 의한다. $O$의 점은 $p, f(p), \dots, f^{n-1}(p)$이므로([[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 (2)) 이 값은 $O$의 모든 점에서 같다.

(ii) $\lambda$를 $O$의 곱셈인자라 하고 $|\lambda| < 1$이라 하자. $p \in O$이고 $g = f^n$이라 하면 $g(p) = p$이고 $g'(p) = \lambda$이다. $|\lambda| < s < 1$인 실수 $s$를 잡으면 [[complex-derivative|복소 미분]]의 (2)의 (i)에 의해 실수 $r > 0$이 있어 $|z - p| < r$인 모든 $z$에서 $|g(z) - p| \le s|z - p|$이다. 따라서 $g$는 $B(p, r)$의 점을 $B(p, r)$의 점으로 옮기고, $B(p, r)$의 모든 $z$와 모든 자연수 $k$에서 $|f^{nk}(z)| = |g^k(z)| < |p| + r$이다. $z \notin \mathrm{K}_c$라면 채워진 (2)의 (iv)에 의해 충분히 큰 모든 번호 $j$에서 $|f^j(z)| > |p| + r$이어야 하므로 모순이다. 그러므로 $B(p, r) \subseteq \mathrm{K}_c$이고 $p \in \operatorname{Int} \mathrm{K}_c$이다. $p$는 $O$의 아무 점이다.

(iii) $|\lambda| > 1$이고 $p \in O$라 하자. $p \in \mathrm{K}_c$이다(채워진 (3)의 (ii)). $p \notin \mathrm{J}_c$라 하면 $B(p, r) \subseteq \mathrm{K}_c$인 실수 $r > 0$이 있고, 채워진 (2)의 (ii)에 의해 $B(p, r)$의 모든 $z$와 모든 자연수 $k$에서 $|f^{nk}(z)| < \rho$이다. [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (4)에 의해 $|(f^{nk})'(p)| \le \rho / r$이다. 한편 $g = f^n$으로 두면 $g(p) = p$이므로 연쇄법칙과 귀납법에 의해 $(f^{nk})'(p) = (g^k)'(p) = \lambda^k$이다. 따라서 모든 자연수 $k$에서 $|\lambda|^k \le \rho / r$인데, 이것은 [[geometric-sequence-limit|등비수열의 극한]]의 (3)에 어긋난다.
:::

## 예시와 반례

:::example[$f_c$의 고정점의 곱셈인자]
$f_c$의 고정점은 $z^2 - z + c = 0$의 근이고, 고정점 $p$의 곱셈인자는 $2p$입니다. 두 근의 합은 $1$이므로 두 곱셈인자의 합은 $2$입니다. 그래서 둘 다 끌어당길 수는 없습니다.

$c = -1$이면 고정점은 $\frac{1 \pm \sqrt5}{2}$이고 곱셈인자 $1 + \sqrt5$와 $1 - \sqrt5$의 절댓값은 모두 $1$보다 큽니다. 두 고정점은 $\mathrm{J}_{-1}$의 원소입니다. 주기 $2$인 궤도 $\{0, -1\}$의 곱셈인자는 $2^2 \cdot 0 \cdot (-1) = 0$이므로 $0$과 $-1$은 $\mathrm{K}_{-1}$의 내부의 점입니다.
:::

:::example[$c = 0$일 때 원 위의 주기점]
$f_0^n(z) = z^{2^n}$의 고정점은 $0$과, $z^{2^n - 1} = 1$인 $z$입니다. $0$의 곱셈인자는 $0$이고 $0$은 $\mathrm{K}_0 = C(0, 1)$의 내부의 점입니다. $z^{2^n - 1} = 1$인 $z$에서 $f_0^n$의 미분계수는 $2^n z^{2^n - 1} = 2^n$입니다. 이런 $z$는 단위원 $\mathrm{J}_0$ 위의 점이고 그 궤도는 밀어냅니다.
:::

:::counterexample[곱셈인자의 절댓값이 $1$인 고정점]
(5)는 곱셈인자의 절댓값이 정확히 $1$인 궤도에 대해서는 아무 말도 하지 않습니다. $c = \frac14$이면 $z^2 - z + \frac14 = (z - \frac12)^2$이므로 고정점은 $\frac12$ 하나이고 곱셈인자는 $1$입니다. 실수 $x > \frac12$에서 $f_{1/4}(x) - x = (x - \frac12)^2$이므로 $x$의 궤도는 커지기만 하고, 유계라면 수렴하고([[monotone-convergence-theorem|단조수렴정리]]) 극한은 $\frac12$보다 큰 고정점이어야 하는데([[iterates-of-a-map|함수의 반복과 궤도]]의 (5)) 그런 고정점이 없습니다. 따라서 $\frac12$ 바로 오른쪽의 점은 모두 $\mathrm{K}_{1/4}$ 밖에 있고, (2)의 (i)에 의해 $\frac12 \in \mathrm{J}_{1/4}$입니다. 이 고정점은 밀어내지 않지만 줄리아 집합의 점입니다.
:::

:::remark[내부가 없는 채워진 줄리아 집합]
$\mathrm{J}_c$와 $\mathrm{K}_c$가 다른 집합일 까닭은 없습니다. $c = -2$이면 $\mathrm{K}_{-2}$는 선분이어서 내부가 공집합이고 둘은 같습니다. 이때 (5)의 (ii)에 의해 $f_{-2}$에는 끌어당기는 주기 궤도가 없습니다.
:::

## 확인 질문

:::check[$c = -2$의 고정점은 어디에 있는가?]
$f_{-2}$의 고정점을 모두 구하고 곱셈인자를 계산해, (4)와 (5)가 맞는지 보세요.

---

$z^2 - z - 2 = (z - 2)(z + 1) = 0$이므로 고정점은 $2$와 $-1$이고 곱셈인자는 $4$와 $-2$입니다. 절댓값이 모두 $1$보다 크므로 (5)의 (iii)에 의해 둘 다 $\mathrm{J}_{-2}$의 원소이고, (4)의 선분에 실제로 들어 있습니다. $2$는 선분의 끝점입니다.
:::

:::check[콤팩트를 뺄 수 있는가?]
(3)에서 $L$이 콤팩트라는 가정을 빼고 $L = \mathbb{C} - \mathrm{K}_c$로 두면 어떻게 될까요?

---

성립하지 않습니다. $c = 0$이고 $M = 2$라 합시다. 자연수 $n$마다 $|z| > 1$이고 $|z|^{2^n} \le 2$인 점, 예를 들어 실수 $z = 2^{1/2^n}$이 있습니다. $\mathrm{K}_0$에 가까운 점일수록 멀어지는 데 오래 걸리므로 모든 점에 통하는 $N$은 없습니다.
:::
