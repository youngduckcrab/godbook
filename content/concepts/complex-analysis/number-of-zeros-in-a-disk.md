---
title: 원판 안의 영점의 개수
title_en: Number of Zeros in a Disk
aliases: [중복도로 센 영점의 개수, 영점의 개수, number of zeros counted with multiplicity]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "닫힌 공 C(a, r) 가 정칙함수 f 의 정의역에 들고 그 안의 영점마다 중복도가 정해질 때, 열린 공 B(a, r) 의 영점 z 와 1 이상 중복도 이하인 정수 j 의 순서쌍 (z, j) 전체의 집합 M(f; a, r) 의 원소의 개수를 N(f; a, r) 로 쓰고 B(a, r) 에 있는 f 의 중복도로 센 영점의 개수라 한다. 영점을 서로 다르게 늘어놓은 아무 열에서 N(f; a, r) 는 중복도의 합이고, 영점이 없는 것은 정확히 N(f; a, r) = 0 일 때이며, 반지름을 키울 때 늘어난 개수는 그 사이의 영점을 중복도로 센 것이다. c(z − b)^m 꼴의 함수는 b 가 B(a, r) 에 있으면 m 개, 없으면 0 개이다."
requires: [zeros-of-holomorphic-functions, finitely-many-zeros-in-a-closed-disk, finite-set, number-of-elements-is-unique, disjoint-union-count, cartesian-product, finite-sum-of-reals, real-number-arithmetic, mathematical-induction, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, complex-derivative, complex-derivative-rules, complex-polynomial-function]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, 5.4.1 소절 The argument principle, Theorem 5.4.1 과 그 뒤 문단 (p.136); 5.4.2 소절 Rouché's theorem, Example 5.4.4 (p.141); 5.4.3 소절 Hurwitz's theorem, Theorem 5.4.6 의 증명 뒤 문단 (p.142)"
    checked: original
    note: "출처 Theorem 5.4.1(p.136)은 영점을 'z_1, …, z_n denote the zeros of f counted with multiplicity' 로 늘어놓고, 바로 뒤 문단에서 중복도 m 인 영점은 m 번 되풀이해 적는다는 뜻이라고 하며 z²(z − 1)³ 의 영점을 0, 0, 1, 1, 1 로 적는다. 출처는 이 개수에 기호를 붙이지 않고, 루셰 정리(Theorem 5.4.2, p.139)에서 감는 수가 1 인 점의 집합 V 에 있는 영점의 개수를 N_f 로 쓴다. 이 항목은 되풀이해 적은 열 대신 순서쌍 (z, j) 의 집합 M(f; a, r) 를 두고 그 원소의 개수로 정의하므로, 영점을 늘어놓는 차례에 상관없이 하나로 정해진다는 것이 정의에서 나온다. 중복도의 합과 같다는 것은 (1)이다. N(f; a, r) 는 출처의 N_f 에 원판의 중심과 반지름을 함께 적은 꼴이다. 예시 '중복도 2 인 영점이 있는 다항함수'는 이 쪽의 z²(z − 1)³ 와 같은 발상(중복도가 2 이상인 영점을 중복도만큼 센다)이다. 반례 '원 위에 있는 영점'은 출처 p.142 의 문단(Theorem 5.4.6 의 증명 뒤)이 f(z) = z − 1 은 단위원 위에서 0 이지만 단위 원판 안에서는 0 이 아니라고 적는 것과 같은 대상이고, (4)의 (ii)의 둘째 문장에서 c = 1, b = 1, m = 1 인 경우이다. 출처 Example 5.4.4(p.141)는 zⁿ 이 원판 Δ_{1+ε}(0) 에 영점을 n 개 갖는다고 적는다. 이것은 (4)의 (i)에서 c = 1, b = 0, m = n 인 경우이다."
  - ref: beck-first-course-complex-analysis
    loc: "Argument Principle and Rouché's Theorem 절, Theorem argprinc, source/sec_argprinc.ptx:106–119; Example roucheexample, source/sec_argprinc.ptx:212–248"
    checked: original
    note: "출처 Theorem argprinc(112–115줄)는 Z(f, γ) 를 'the number of zeros of f inside γ counted according to multiplicity' 로 쓴다. 'inside γ' 는 양의 방향의 단순 닫힌 경로의 안쪽이다. 이 항목은 원판 B(a, r) 에서만 센다. 출처 Example roucheexample(sec_argprinc.ptx:212–248)은 z⁵ 이 원점에 중복도 5 인 근 하나만 가지므로 Z(z⁵, C[0, 2]) = 5 라고 적는다. 이것은 (4)의 (i)에서 c = 1, b = 0, m = 5 인 경우이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
영점, 영점의 분류의 (가)와 (나), 영점의 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이다. 유한집합과 "원소를 $n$개 갖는다"는 [[finite-set]], 원소의 개수 $|A|$는 [[number-of-elements-is-unique]], 순서쌍과 곱집합 $\mathbb{C} \times \mathbb{N}$은 [[cartesian-product]], 실수의 유한 합 $\sum_{k=1}^{n}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리, 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수는 [[complex-derivative|복소 미분]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $f : G \to \mathbb{C}$는 정칙함수이며, $a$는 복소수, $r$은 양의 실수이고 $C(a, r) \subseteq G$이다. 또 $C(a, r)$에 있는 $f$의 영점마다 영점의 분류의 (나)가 성립한다고 하자. 곧 [[finitely-many-zeros-in-a-closed-disk|닫힌 원판 안의 영점은 유한 개]]의 (1)의 가정이 성립한다. $B(a, r)$에 있는 $f$의 영점 $z$의 중복도를 $m(z)$로 쓴다($m$은 이 항목 안의 이름이다).

**중복도로 센 영점의 개수.**
$$
\begin{aligned}
&M(f; a, r) \\
&\quad = \{\,(z, j) \in \mathbb{C} \times \mathbb{N} : z \in B(a, r), \\
&\qquad f(z) = 0,\ 1 \le j \le m(z)\,\}
\end{aligned}
$$
로 둔다. 아래 (1)에 의해 $M(f; a, r)$는 유한집합이다. 그 원소의 개수
$$
N(f; a, r) = |M(f; a, r)|
$$
를 $B(a, r)$에 있는 $f$의 **중복도로 센 영점의 개수**(number of zeros counted with multiplicity)라 한다. $N(f; a, r)$는 $0$ 이상인 정수이다.

다음이 성립한다.

1. (**중복도의 합**) $M(f; a, r)$는 유한집합이다. $B(a, r)$에 있는 $f$의 영점 전체의 집합은 유한집합이고, 그 원소를 서로 다르게 늘어놓은 아무 열 $z_1, \dots, z_n$($n$은 $0$ 이상인 정수)에서 $m_k = m(z_k)$로 두면
   $$
   N(f; a, r) = \sum_{k=1}^{n} m_k
   $$
   이다. 오른쪽은 정수 $m_k$의 실수의 유한 합이고($n < k$에서는 $m_k = 0$으로 두어 수열로 본다) 정수이다. $n = 0$이면 $N(f; a, r) = 0$이다.
2. (영점이 있는가)
   - (i) $N(f; a, r) = 0$인 것은 정확히 $B(a, r)$에 $f$의 영점이 없을 때이다.
   - (ii) $z_0 \in B(a, r)$가 중복도 $m$인 $f$의 영점이면 $m \le N(f; a, r)$이다.
   - (iii) $B(a, r)$에 있는 $f$의 영점 전체의 집합이 원소를 $n$개 가지면 $n \le N(f; a, r)$이다. 특히 $N(f; a, r) = 1$이면 $B(a, r)$에 있는 $f$의 영점은 정확히 하나이고 그 중복도는 $1$이다.
3. (반지름 비교) $r < r'$인 실수 $r'$에서 $C(a, r') \subseteq G$이고 $C(a, r')$에 있는 $f$의 영점마다 영점의 분류의 (나)가 성립한다고 하자. 그러면 $M(f; a, r) \subseteq M(f; a, r')$이고
   $$
   \begin{aligned}
   &M(f; a, r') - M(f; a, r) \\
   &\quad = \{\,(z, j) \in \mathbb{C} \times \mathbb{N} : \\
   &\qquad r \le |z - a| < r',\ f(z) = 0, \\
   &\qquad 1 \le j \le m(z)\,\}
   \end{aligned}
   $$
   이며, 이 집합은 유한집합이고 원소를 $N(f; a, r') - N(f; a, r)$개 갖는다. 여기서 $m(z)$는 $B(a, r')$에 있는 영점 $z$의 중복도이다.
4. (**영점이 한 점뿐인 거듭제곱**) $c$가 $0$이 아닌 복소수, $b$가 복소수, $m$이 자연수이고 $G$의 모든 $z$에서 $f(z) = c(z - b)^m$이라 하자. 그러면 $f$의 영점은 $b$ 하나이고 그 중복도는 $m$이며, 위의 가정(곧 $C(a, r)$의 영점마다 (나))은 저절로 성립한다. 또
   - (i) $|b - a| < r$이면 $N(f; a, r) = m$이고,
   - (ii) $r \le |b - a|$이면 $N(f; a, r) = 0$이다. 특히 $b$가 원 $|z - a| = r$ 위에 있어도 $N(f; a, r)$는 정해지고 $0$이다.
:::

:::english
Zeros, alternatives (가) and (나) of the classification of zeros, and the multiplicity of a zero are those of the entry on zeros of holomorphic functions. Finite sets and "has $n$ elements" are those of the entry on finite sets, the number of elements $|A|$ that of the entry on the uniqueness of the number of elements, ordered pairs and the Cartesian product $\mathbb{C} \times \mathbb{N}$ those of the entry on Cartesian products, and finite sums of reals $\sum_{k=1}^{n}$ those of the entry on finite sums of reals. Complex numbers are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, and absolute values those of the entry on the modulus of a complex number. The metric of $\mathbb{C}$, open balls $B(a, r)$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Holomorphic functions are those of the entry on the complex derivative.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $f : G \to \mathbb{C}$ is a holomorphic function, $a$ is a complex number, $r$ is a positive real number, and $C(a, r) \subseteq G$. Suppose moreover that alternative (나) of the classification of zeros holds at every zero of $f$ in $C(a, r)$; that is, the hypothesis of (1) of the entry on finitely many zeros in a closed disk holds. For a zero $z$ of $f$ in $B(a, r)$ we write $m(z)$ for its multiplicity ($m$ is a name used only in this entry).

**Number of zeros counted with multiplicity.** Put
$$
\begin{aligned}
&M(f; a, r) \\
&\quad = \{\,(z, j) \in \mathbb{C} \times \mathbb{N} : z \in B(a, r), \\
&\qquad f(z) = 0,\ 1 \le j \le m(z)\,\}.
\end{aligned}
$$
By (1) below, $M(f; a, r)$ is a finite set. Its number of elements
$$
N(f; a, r) = |M(f; a, r)|
$$
is called the **number of zeros of $f$ in $B(a, r)$ counted with multiplicity**. $N(f; a, r)$ is a nonnegative integer.

The following hold.

1. (**Sum of multiplicities**) $M(f; a, r)$ is a finite set. The set of all zeros of $f$ in $B(a, r)$ is finite, and for any listing $z_1, \dots, z_n$ of its elements without repetition ($n$ a nonnegative integer), with $m_k = m(z_k)$,
   $$
   N(f; a, r) = \sum_{k=1}^{n} m_k.
   $$
   The right side is a finite sum of reals of the integers $m_k$ (regarded as a sequence by putting $m_k = 0$ for $n < k$) and is an integer. If $n = 0$, then $N(f; a, r) = 0$.
2. (Whether there are zeros)
   - (i) $N(f; a, r) = 0$ exactly when $f$ has no zero in $B(a, r)$.
   - (ii) If $z_0 \in B(a, r)$ is a zero of $f$ of multiplicity $m$, then $m \le N(f; a, r)$.
   - (iii) If the set of all zeros of $f$ in $B(a, r)$ has $n$ elements, then $n \le N(f; a, r)$. In particular, if $N(f; a, r) = 1$, then $f$ has exactly one zero in $B(a, r)$ and its multiplicity is $1$.
3. (Comparing radii) Let $r'$ be a real number with $r < r'$ such that $C(a, r') \subseteq G$ and alternative (나) of the classification of zeros holds at every zero of $f$ in $C(a, r')$. Then $M(f; a, r) \subseteq M(f; a, r')$, and
   $$
   \begin{aligned}
   &M(f; a, r') - M(f; a, r) \\
   &\quad = \{\,(z, j) \in \mathbb{C} \times \mathbb{N} : \\
   &\qquad r \le |z - a| < r',\ f(z) = 0, \\
   &\qquad 1 \le j \le m(z)\,\};
   \end{aligned}
   $$
   this set is finite and has $N(f; a, r') - N(f; a, r)$ elements. Here $m(z)$ is the multiplicity of a zero $z$ in $B(a, r')$.
4. (**A power with a single zero**) Let $c$ be a nonzero complex number, $b$ a complex number, $m$ a natural number, and suppose $f(z) = c(z - b)^m$ for all $z$ in $G$. Then the only zero of $f$ is $b$, its multiplicity is $m$, and the hypothesis above (alternative (나) at every zero in $C(a, r)$) holds automatically. Moreover,
   - (i) if $|b - a| < r$, then $N(f; a, r) = m$;
   - (ii) if $r \le |b - a|$, then $N(f; a, r) = 0$. In particular, even when $b$ lies on the circle $|z - a| = r$, $N(f; a, r)$ is defined and equals $0$.
:::

## 직관

중복도가 $3$인 영점은 그 근처에서 $f$가 $(z - a)^3$처럼 보이는 점입니다. 함수를 조금 흔들면 이런 영점은 가까이 있는 서로 다른 영점 셋으로 갈라질 수 있으므로, 영점을 셀 때는 중복도만큼 세는 것이 자연스럽습니다. 다항함수 $(z - 1)^3$의 영점은 $1$ 하나이지만 중복도로 세면 셋입니다.

"중복도만큼 센다"를 "영점을 늘어놓고 중복도를 더한다"로 정의하면, 늘어놓는 차례마다 합이 같은지를 따로 보여야 합니다. 이 항목은 그 대신 영점 $z$마다 번호표 $1, 2, \dots, m(z)$를 붙인 순서쌍 $(z, j)$를 모은 집합 $M(f; a, r)$를 만들고 그 원소의 개수를 $N(f; a, r)$로 둡니다. 집합의 원소의 개수는 늘어놓는 차례와 상관없이 하나로 정해지고, 중복도의 합과 같다는 것은 (1)이 보입니다.

세는 곳은 열린 공 $B(a, r)$입니다. 원 $|z - a| = r$ 위의 영점은 세지 않습니다. 반지름을 $r$에서 $r'$로 키우면 $r \le |z - a| < r'$인 영점이 새로 세어지는데, (3)이 그것을 말합니다. 그래서 원 위의 영점은 작은 원판의 개수에는 들지 않고 큰 원판의 개수에는 듭니다.

$C(a, r)$의 영점마다 중복도가 정해진다는 가정은 빼면 안 됩니다. 값이 늘 $0$인 함수에서는 중복도가 정해지지 않고, 영점도 무한히 많습니다.

## 증명

:::idea
$B(a, r)$의 영점은 닫힌 원판 안의 영점의 유한성에 의해 유한 개입니다. 영점 $z_k$마다 집합 $\{z_k\} \times \{1, \dots, m_k\}$를 만들면 이것들은 서로 만나지 않고 그 합집합이 $M(f; a, r)$이므로, 서로소인 합집합의 원소의 개수를 하나씩 더해 가는 귀납법으로 (1)을 얻습니다. (2)는 단사를 만들어 개수를 비교하고, (3)은 차집합의 원소의 개수입니다.
:::

:::hint
$z_k$와 $z_l$이 다르면 $(z_k, j)$와 $(z_l, j')$은 첫째 성분이 달라 같은 순서쌍이 아닙니다.
:::

:::proof
**정의가 뜻을 갖는다.** $B(a, r) \subseteq C(a, r)$이므로 $B(a, r)$의 영점 $z$에서 영점의 분류의 (나)가 성립하고, [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)에 의해 그 중복도 $m(z)$는 하나로 정해진 자연수입니다. 따라서 $M(f; a, r)$는 조건으로 정한 $\mathbb{C} \times \mathbb{N}$의 부분집합입니다.

**(1)의 증명.** 가정은 [[finitely-many-zeros-in-a-closed-disk|닫힌 원판 안의 영점은 유한 개]]의 (1)의 가정이므로, 그 (1)에 의해 $Z_B = \{z \in B(a, r) : f(z) = 0\}$은 유한집합입니다. $z_1, \dots, z_n$을 $Z_B$의 원소를 서로 다르게 늘어놓은 아무 열이라 하고 $m_k = m(z_k)$로 둡니다. 곧 $k$에 $z_k$를 대응시키는 함수 $\{1, \dots, n\} \to Z_B$는 [[finite-set]]의 정의의 전단사입니다. 실수의 유한 합을 쓰기 위해 $n < k$인 자연수 $k$에서 $m_k = 0$으로 두어 $(m_k)$를 수열로 봅니다. [[finite-sum-of-reals|실수의 유한 합]]의 (4)에 의해 아래의 합은 $k \le n$인 항에만 의존하므로, 이렇게 둔 것은 결과에 영향을 주지 않습니다.

$1 \le k \le n$인 $k$마다
$$
L_k = \{(z_k, j) : j \in \mathbb{N},\ 1 \le j \le m_k\}
$$
로 둡니다(이 증명 안의 이름). $j$에 $(z_k, j)$를 대응시키는 함수 $\{1, \dots, m_k\} \to L_k$는 전사이고(정의), [[cartesian-product]]에 의해 $(z_k, j) = (z_k, j')$이면 $j = j'$이므로 단사입니다. 따라서 $L_k$는 원소를 $m_k$개 갖는 유한집합입니다.

$0 \le p \le n$인 정수 $p$마다 $M_p = \{(z, j) \in M(f; a, r) : z = z_k \text{인 } k \in \{1, \dots, p\}\text{가 있다}\}$로 두고, 다음을 $p$에 대한 귀납법([[mathematical-induction]]의 시작점이 $0$인 꼴)으로 보입니다. "$p \le n$이면 $M_p$는 유한집합이고 $|M_p| = \sum_{k=1}^{p} m_k$이다."

- $p = 0$이면 $\{1, \dots, 0\} = \emptyset$이므로 $M_0 = \emptyset$이고, [[finite-set]]의 (F2)에 의해 $\emptyset$은 원소를 $0$개 갖습니다. 실수의 유한 합의 (2)에 의해 빈 합은 $0$이므로 등식이 성립합니다.
- $p < n$이고 $p$에서 성립한다고 합시다. $M_{p+1} = M_p \cup L_{p+1}$입니다. 실제로 $(z, j) \in M_{p+1}$이면 $z = z_k$인 $k \le p + 1$이 있고, $k \le p$이면 $(z, j) \in M_p$, $k = p + 1$이면 $1 \le j \le m(z_{p+1}) = m_{p+1}$이므로 $(z, j) \in L_{p+1}$입니다. 거꾸로 $M_p \subseteq M_{p+1}$이고, $z_{p+1} \in B(a, r)$은 영점이므로 $L_{p+1}$의 원소 $(z_{p+1}, j)$는 $M(f; a, r)$의 원소이며 $M_{p+1}$에 듭니다. 또 $M_p \cap L_{p+1} = \emptyset$입니다. $(z, j) \in M_p$이면 $z = z_k$인 $k \le p$가 있고, $z_1, \dots, z_n$은 서로 다르므로 $z_k \ne z_{p+1}$이어서 cartesian-product 에 의해 $(z, j)$는 첫째 성분이 $z_{p+1}$인 $L_{p+1}$의 어느 원소와도 같지 않기 때문입니다. [[disjoint-union-count]]의 (1)에 의해 $M_{p+1}$은 유한집합이고
  $$
  \begin{aligned}
  |M_{p+1}| &= |M_p| + |L_{p+1}| \\
  &= \sum_{k=1}^{p} m_k + m_{p+1} \\
  &= \sum_{k=1}^{p+1} m_k
  \end{aligned}
  $$
  입니다. 마지막 등호는 실수의 유한 합의 (3)이고, 정수의 합을 실수의 합으로 읽어도 같은 수라는 것은 [[real-number-arithmetic]]의 (K7)입니다.

$p = n$에서 $M_n = M(f; a, r)$입니다. $(z, j) \in M(f; a, r)$이면 $z \in Z_B$이고, $z_1, \dots, z_n$이 $Z_B$의 원소를 모두 늘어놓았으므로 $z = z_k$인 $k \le n$이 있기 때문입니다. 따라서 $M(f; a, r)$는 유한집합이고 $N(f; a, r) = \sum_{k=1}^{n} m_k$입니다. 이 합은 정수를 차례로 더한 것이므로 (K7)에 의해 정수입니다. $n = 0$이면 빈 합이므로 $0$입니다.

**(2)의 증명.** (i) $B(a, r)$에 영점이 없으면 $M(f; a, r) = \emptyset$이므로 $N(f; a, r) = 0$입니다. 영점 $z_0 \in B(a, r)$가 있으면 그 중복도 $m(z_0)$는 자연수이므로 $(z_0, 1) \in M(f; a, r)$이고, $M(f; a, r)$는 공집합이 아니어서 finite-set 의 (F2)에 의해 원소를 $0$개 갖지 않습니다. 곧 $N(f; a, r) \ne 0$입니다.

(ii) $j$에 $(z_0, j)$를 대응시키는 함수 $\{1, \dots, m\} \to M(f; a, r)$는 cartesian-product 에 의해 단사입니다. $\{1, \dots, m\}$은 원소를 $m$개 가지므로(finite-set 의 (F2)) [[number-of-elements-is-unique]]의 (3)에 의해 $m \le N(f; a, r)$입니다.

(iii) $z_1, \dots, z_n$을 영점을 서로 다르게 늘어놓은 열이라 하면 $k$에 $(z_k, 1)$을 대응시키는 함수 $\{1, \dots, n\} \to M(f; a, r)$는 단사이므로, 같은 (3)에 의해 $n \le N(f; a, r)$입니다. $N(f; a, r) = 1$이면 (i)에 의해 영점이 있으므로 $n \ge 1$이고, $n \le 1$이므로 $n = 1$입니다. 그 하나뿐인 영점의 중복도를 $m$이라 하면 (ii)에 의해 $m \le 1$이고 $m$은 자연수이므로 $m = 1$입니다.

**(3)의 증명.** $C(a, r) \subseteq C(a, r')$이므로 $C(a, r)$에 있는 영점은 $C(a, r')$에 있는 영점이고, 거기서 (나)가 성립합니다. 따라서 $M(f; a, r)$와 $M(f; a, r')$가 모두 정해집니다. 두 정의에서 영점 $z$의 중복도는 같은 함수 $f$의 (나)의 자연수이므로 같은 수입니다. $(z, j) \in M(f; a, r)$이면 $|z - a| < r < r'$이므로 $(z, j) \in M(f; a, r')$입니다. $(z, j) \in M(f; a, r')$가 $M(f; a, r)$에 들지 않는 것은 정확히 $z \notin B(a, r)$, 곧 $r \le |z - a|$일 때이므로 차집합은 진술의 집합입니다. [[disjoint-union-count]]의 (2)에 의해 차집합은 유한집합이고 원소를 $|M(f; a, r')| - |M(f; a, r)| = N(f; a, r') - N(f; a, r)$개 갖습니다.

**(4)의 증명.** $z \ne b$이면 $z - b \ne 0$이므로 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (2)에 의해 $(z - b)^m \ne 0$이고, $c \ne 0$이며 [[complex-field]]에서 $0$이 아닌 두 복소수의 곱은 $0$이 아니므로 $f(z) \ne 0$입니다. $m \ge 1$이므로 $f(b) = c \cdot 0^m = 0$입니다. 따라서 $f$의 영점은 $b$ 하나입니다. 값이 $c$인 상수함수 $g : G \to \mathbb{C}$는 [[complex-derivative|복소 미분]]의 (5)에 의해 정칙함수이고 $g(b) = c \ne 0$이며 $G$의 모든 $z$에서 $f(z) = (z - b)^m g(z)$이므로, $b$에서 (나)가 성립하고 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)에 의해 그 중복도는 $m$입니다. $C(a, r)$에 영점이 있다면 그것은 $b$이므로 가정이 성립합니다.

(i) $B(a, r)$에 있는 영점 전체의 집합은 $\{b\}$이므로 (1)을 $n = 1$, $z_1 = b$, $m_1 = m$으로 쓰면 실수의 유한 합의 (2)에 의해 $N(f; a, r) = m$입니다. (ii) $b \notin B(a, r)$이므로 $B(a, r)$에 영점이 없고, (2)의 (i)에 의해 $N(f; a, r) = 0$입니다.
:::

## 예시와 반례

:::example[중복도 2 인 영점이 있는 다항함수]
$z$에서의 값이 $f(z) = (z - i)^2 (z + 3)$인 함수 $f : \mathbb{C} \to \mathbb{C}$를 봅시다. $z - i$, $z + 3$의 함수는 [[complex-polynomial-function|복소 다항함수]]이므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (iii)에 의해 정함수이고, 같은 항목의 (2)에 의해 그 곱인 $f$와 $(z - i)^2$의 함수도 정함수입니다([[power-of-a-complex-number]]의 거듭제곱). 영점은 $i$와 $-3$뿐입니다([[complex-field]]의 체의 성질에 의해 곱이 $0$이면 인수 하나가 $0$입니다).

- $i$에서는 $g(z) = z + 3$으로 두면 $f(z) = (z - i)^2 g(z)$이고 $g(i) = 3 + i \ne 0$이므로 (나)가 성립하고 중복도는 $2$입니다.
- $-3$에서는 $g(z) = (z - i)^2$으로 두면 $f(z) = (z + 3) g(z)$이고 $g(-3) = (-3 - i)^2 = 8 + 6i \ne 0$이므로 중복도는 $1$입니다.

$f(0) = (-i)^2 \cdot 3 = -3 \ne 0$이므로 모든 양의 실수 $r$에서 [[finitely-many-zeros-in-a-closed-disk|닫힌 원판 안의 영점은 유한 개]]의 (2)의 (ii)($w = 0$)에 의해 가정이 성립합니다. $|i| = 1$, $|-3| = 3$이므로
$$
\begin{aligned}
M(f; 0, 2) &= \{(i, 1),\ (i, 2)\}, \\
M(f; 0, 4) &= \{(i, 1),\ (i, 2),\ (-3, 1)\}
\end{aligned}
$$
이고 $N(f; 0, 2) = 2$, $N(f; 0, 4) = 3$입니다. 차집합 $\{(-3, 1)\}$은 $2 \le |z| < 4$인 영점 $-3$을 중복도 $1$로 센 것으로, (3)과 맞습니다. $B(0, 2)$에 있는 서로 다른 영점은 $i$ 하나뿐이지만 $N(f; 0, 2) = 2$입니다.
:::

:::counterexample[원 위에 있는 영점]
$z$에서의 값이 $z - 1$인 정함수 $f$와 $a = 0$, $r = 1$을 봅시다. $f(0) = -1 \ne 0$이므로 가정이 성립합니다. $f$의 영점은 $1$ 하나이고 $|1| = 1$이므로 $1 \in C(0, 1)$이지만 $1 \notin B(0, 1)$입니다. 따라서 $M(f; 0, 1) = \emptyset$이고 $N(f; 0, 1) = 0$입니다. 닫힌 공 $C(0, 1)$에 영점이 있어도 $N(f; 0, 1)$은 그것을 세지 않습니다. 반지름 $2$에서는 $N(f; 0, 2) = 1$이고, (3)의 차집합은 $1 \le |z| < 2$인 영점 $1$을 센 $\{(1, 1)\}$입니다.
:::

## 확인 질문

:::check[$z$에서의 값이 $z^3 - z$인 정함수 $f$에서 $N(f; 0, 2)$는 무엇인가?]
$z^3 - z = z(z - 1)(z + 1)$이므로 영점은 $0$, $1$, $-1$이고 모두 $B(0, 2)$에 있습니다. 예컨대 $0$에서는 $g(z) = z^2 - 1$이 $g(0) = -1 \ne 0$이므로 중복도가 $1$이고, $1$과 $-1$에서도 남은 인수의 값이 각각 $1 \cdot 2 = 2$, $(-1)(-2) = 2$로 $0$이 아니므로 중복도가 $1$입니다. 가정은 $f(2) = 6 \ne 0$과 [[finitely-many-zeros-in-a-closed-disk|닫힌 원판 안의 영점은 유한 개]]의 (2)의 (ii)로 성립합니다. (1)에 의해 $N(f; 0, 2) = 1 + 1 + 1 = 3$입니다.
:::

:::check[$N(f; a, r) = 2$이면 $B(a, r)$에 서로 다른 영점이 둘 있는가?]
그렇다고 할 수 없습니다. 중복도가 $2$인 영점 하나여도 $N(f; a, r) = 2$입니다. 예컨대 $z$에서의 값이 $z^2$인 정함수의 영점은 $0$ 하나이고 $z^2 = (z - 0)^2 \cdot 1$이므로 중복도가 $2$이며, $N(f; 0, 1) = 2$입니다. (2)의 (iii)이 말하는 것은 서로 다른 영점이 $2$개 이하라는 것뿐입니다.
:::
