---
title: 강한 정칙 그래프의 고윳값
title_en: Eigenvalues of Strongly Regular Graphs
aliases: [강한 정칙 그래프의 정수 조건, 적분 조건, integrality condition, spectrum of a strongly regular graph, multiplicities of a strongly regular graph]
kind: theorem
field: combinatorics
msc: ["05E30", "05C50"]
level: undergrad
summary: 강한 정칙 그래프의 고윳값과 그 겹침을 네 매개변수로 나타낸다. 겹침이 정수라는 것에서, 두 고윳값이 정수이거나 매개변수가 (4c+1, 2c, c−1, c) 꼴이라는 조건을 얻는다. 세기만으로는 배제되지 않는 매개변수를 이 조건으로 배제한다.
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, even-and-odd, divisibility, rational-and-irrational-numbers, irrationality-of-square-root-of-nonsquare, dimension, linear-map, kernel-and-range, eigenvalue-and-eigenvector, inner-product-space, norm-in-inner-product-space, orthonormal-basis, orthogonal-complement, linear-combination-and-span, degree-and-handshake-lemma, symmetric-weight-operators, adjacency-matrix-and-walks, ordered-eigenvalues, spectrum-closed-walks-and-diameter, strongly-regular-graph]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "9절 가운데 Strongly regular graphs, Theorem 9.11 과 그 증명, Example 9.12 와 9.14, p.55; Quadratic type 과 Integral type 의 두 문단, Theorem 9.15 와 그 증명, p.56; 4절 Example 4.2 와 4.3, p.20; 8절 Example 8.15, pp.51–52"
    checked: original
    note: "Theorem 9.11 의 앞부분이 이 항목의 (2)와 (3)이고, 그 증명의 길도 같다. 출처의 그래프는 연결이라는 관례 아래에 있어 이 항목의 c ≥ 1 인 경우이다. 이 항목은 c = 0 도 함께 다룬다. 출처의 정리의 뒷부분, 곧 서로 다른 고윳값이 셋인 정칙 그래프에 관한 말은 이 항목에서 다루지 않는다. p.56 의 두 유형이 (4)의 (ii)와 (i)이다. 출처는 두 유형에 동시에 드는 경우가 있다고 적는다. Example 9.14 가 예시 '페테르센 그래프의 고윳값'의 값이고, Example 9.12 의 q = 5 인 경우가 예시 '꼭짓점 다섯의 사이클'의 고윳값이다. Theorem 9.15 의 결론에 차수 4 가 없다는 것이 반례 '세기로는 막히지 않는 매개변수 둘'의 앞의 매개변수 (17, 4, 0, 1)에 해당한다. Example 4.3 의 완전 이분 그래프는 확인 질문 '$c = k$인 강한 정칙 그래프의 고윳값은 무엇인가?'의 경우이고, 그 고윳값은 Example 8.15 에 있다."
  - ref: sason-strongly-regular-friendship
    loc: "3.3절, Proposition 3.1 의 (2)와 그 증명, 식 (21), p.11; 5절 Theorem 5.2, pp.20–21"
    checked: original
    note: "Proposition 3.1 의 (2)는 겹침의 두 배를 적은 식이 0 이상인 짝수라는 것이고, 이 항목의 (3)의 식이다. Theorem 5.2 의 (2)가 연결인 경우의 고윳값과 겹침, (4)가 이 항목의 (4)의 (i) 가운데 고윳값이 정수라는 것, (6)이 연결이 아닌 경우의 두 고윳값과 겹침이다. 증명은 다른 책에 돌린다."
  - ref: haemers-hoffman-ratio-bound
    loc: "3절 History, p.2"
    checked: original
    note: "강한 정칙 그래프의 고윳값이 (k − λ₂)(k − λ_n) = (k + λ₂λ_n)n 을 만족한다고 적는다. 이 항목의 (1)의 (k − r)(k − s) = nc 와 rs = c − k 를 합한 것과 같은 식이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
강한 정칙 그래프와 그 매개변수는 [[strongly-regular-graph|강한 정칙 그래프]], 인접 사상 $\mathrm{M} = \mathrm{M}_{a^G}$와 $e_V$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_j(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다. $i$는 항등함수이다.

$G = (V, E)$가 매개변수 $(n, k, a, c)$인 강한 정칙 그래프라 하자. 정수
$$
\begin{aligned}
D &= (a - c)^2 + 4(k - c), \\
N &= 2k + (n - 1)(a - c)
\end{aligned}
$$
를 둔다. 아래 (1)에 의해 $D \ge 1$이고
$$
\begin{aligned}
r &= \frac{(a - c) + \sqrt{D}}{2}, \\
s &= \frac{(a - c) - \sqrt{D}}{2}
\end{aligned}
$$
로 정한다. 또
$$
\begin{aligned}
m_r &= \dim \{f \in \mathbb{R}^V : \langle f, e_V \rangle = 0, \\
&\qquad\qquad \mathrm{M} f = r f\}, \\
m_s &= \dim \{f \in \mathbb{R}^V : \langle f, e_V \rangle = 0, \\
&\qquad\qquad \mathrm{M} f = s f\}
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (두 수 $r$, $s$) $D$는 자연수이고, $r$과 $s$는 $t^2 - (a - c)t - (k - c) = 0$의 서로 다른 두 근이다. 곧
   $$
   \begin{aligned}
   r + s &= a - c, \\
   rs &= c - k, \\
   r - s &= \sqrt{D}
   \end{aligned}
   $$
   이고, $(k - r)(k - s) = nc$이다. 또 $-k \le s \le -1$이고 $0 \le r \le k$이다. $r = 0$인 것은 정확히 $c = k$일 때이다. $r = k$인 것, $s = -1$인 것, $c = 0$인 것은 서로 동치이다.
2. (고윳값) $\mathrm{M} e_V = k\, e_V$이고, $\langle f, e_V \rangle = 0$인 모든 $f \in \mathbb{R}^V$에서
   $$
   (\mathrm{M} - r\, i)\bigl((\mathrm{M} - s\, i) f\bigr) = 0
   $$
   이다. $\mathrm{M}$의 고윳값은 $k$, $r$, $s$이고 그 밖에는 없다. $c \ge 1$이면 이 셋은 서로 다르고 $k > r > s$이며, $c = 0$이면 $r = k$이고 $s = -1$이다.
3. (겹침) $m_r \ge 1$, $m_s \ge 1$이고
   $$
   \begin{gathered}
   m_r + m_s = n - 1, \\
   k + m_r r + m_s s = 0, \\
   m_r = \frac{1}{2}\Bigl(n - 1 - \frac{N}{\sqrt{D}}\Bigr), \\
   m_s = \frac{1}{2}\Bigl(n - 1 + \frac{N}{\sqrt{D}}\Bigr)
   \end{gathered}
   $$
   이다. $\lambda^\downarrow_1(G) = k$이고, $2 \le j \le m_r + 1$이면 $\lambda^\downarrow_j(G) = r$, $m_r + 2 \le j \le n$이면 $\lambda^\downarrow_j(G) = s$이다. 특히 $\lambda^\downarrow_2(G) = r$이고 $\lambda^\downarrow_n(G) = s$이다.
4. (**정수 조건**, integrality condition)
   - (i) $N \ne 0$이면 $\sqrt{D}$는 자연수이고 $N$을 나누며, $r$과 $s$는 정수이다.
   - (ii) $N = 0$이면 $m_r = m_s = \frac{n - 1}{2}$이고
     $$
     \begin{aligned}
     &(n, k, a, c) \\
     &= (4c + 1,\ 2c,\ c - 1,\ c)
     \end{aligned}
     $$
     이며 $c \ge 1$, $D = n$이다. 이때 $r = \frac{-1 + \sqrt{n}}{2}$이고 $s = \frac{-1 - \sqrt{n}}{2}$이다.
   - (iii) 따라서 $r$이나 $s$가 정수가 아니면 매개변수는 (ii)의 꼴이다.
:::

:::english
Strongly regular graphs and their parameters are those of "Strongly Regular Graphs"; the adjacency operator $\mathrm{M} = \mathrm{M}_{a^G}$ and $e_V$ are those of "Two Operators Defined by a Symmetric Weight"; $\lambda^\downarrow_j(G)$ is that of "Closed Walks, Diameter, and the Spectrum". The identity is denoted by $i$.

Let $G = (V, E)$ be a strongly regular graph with parameters $(n, k, a, c)$. Consider the integers $D = (a - c)^2 + 4(k - c)$ and $N = 2k + (n - 1)(a - c)$. By (1) below, $D \ge 1$, and we put $r = \frac{(a - c) + \sqrt{D}}{2}$ and $s = \frac{(a - c) - \sqrt{D}}{2}$. Let $m_r$ be the dimension of the space of all $f \in \mathbb{R}^V$ with $\langle f, e_V \rangle = 0$ and $\mathrm{M} f = r f$, and $m_s$ the dimension of the space of all $f \in \mathbb{R}^V$ with $\langle f, e_V \rangle = 0$ and $\mathrm{M} f = s f$. The following hold.

1. (The numbers $r$ and $s$) $D$ is a natural number, and $r$ and $s$ are the two distinct roots of $t^2 - (a - c)t - (k - c) = 0$. That is, $r + s = a - c$, $rs = c - k$ and $r - s = \sqrt{D}$, and also $(k - r)(k - s) = nc$. Moreover $-k \le s \le -1$ and $0 \le r \le k$. We have $r = 0$ if and only if $c = k$. The conditions $r = k$, $s = -1$ and $c = 0$ are equivalent.
2. (Eigenvalues) $\mathrm{M} e_V = k\, e_V$, and $(\mathrm{M} - r\, i)\bigl((\mathrm{M} - s\, i) f\bigr) = 0$ for all $f \in \mathbb{R}^V$ with $\langle f, e_V \rangle = 0$. The eigenvalues of $\mathrm{M}$ are $k$, $r$ and $s$, and there are no others. If $c \ge 1$, these three are distinct and $k > r > s$; if $c = 0$, then $r = k$ and $s = -1$.
3. (Multiplicities) $m_r \ge 1$ and $m_s \ge 1$, and $m_r + m_s = n - 1$, $k + m_r r + m_s s = 0$, $m_r = \frac{1}{2}\bigl(n - 1 - \frac{N}{\sqrt{D}}\bigr)$, $m_s = \frac{1}{2}\bigl(n - 1 + \frac{N}{\sqrt{D}}\bigr)$. We have $\lambda^\downarrow_1(G) = k$, $\lambda^\downarrow_j(G) = r$ for $2 \le j \le m_r + 1$, and $\lambda^\downarrow_j(G) = s$ for $m_r + 2 \le j \le n$. In particular $\lambda^\downarrow_2(G) = r$ and $\lambda^\downarrow_n(G) = s$.
4. (Integrality condition)
   - (i) If $N \ne 0$, then $\sqrt{D}$ is a natural number dividing $N$, and $r$ and $s$ are integers.
   - (ii) If $N = 0$, then $m_r = m_s = \frac{n - 1}{2}$ and $(n, k, a, c) = (4c + 1,\ 2c,\ c - 1,\ c)$, with $c \ge 1$ and $D = n$. In this case $r = \frac{-1 + \sqrt{n}}{2}$ and $s = \frac{-1 - \sqrt{n}}{2}$.
   - (iii) Hence if $r$ or $s$ is not an integer, the parameters have the form in (ii).
:::

## 직관

[[strongly-regular-graph|강한 정칙 그래프]]의 (3)은 $\mathrm{M}^2$이 $\mathrm{M}$과 $i$와 $J$로 적힌다는 등식입니다. $J$는 함수의 값을 모두 더해 상수함수로 바꾸는 사상이라, 값의 합이 $0$인 함수에서는 사라집니다. 그러면 남는 것은 $\mathrm{M}$이 만족하는 이차방정식이고, 상수함수의 고윳값 $k$ 말고는 그 두 근 $r$, $s$만 고윳값이 될 수 있습니다.

두 근이 몇 번씩 나오는지는 두 식으로 정해집니다. 겹친 횟수의 합은 $n - 1$이고, 고윳값을 모두 더하면 대각합 $0$입니다. 미지수 둘에 일차식 둘이라 답이 하나입니다.

뜻밖의 힘은 이 답이 개수라는 데서 나옵니다. 식에는 $\sqrt{D}$가 들어 있는데 답은 정수여야 합니다. $\sqrt{D}$가 무리수이면 그 앞의 계수 $N$이 $0$일 수밖에 없고, 그러면 두 근이 똑같은 횟수만큼 나와 매개변수가 한 줄로 정해집니다. 그렇지 않으면 $\sqrt{D}$는 정수이고 $N$을 나누어야 합니다. 꼭짓점을 세는 것만으로는 막히지 않던 매개변수가 여기서 막힙니다.

(4)의 두 경우는 $N$이 $0$인지로 나눈 것이고, $\sqrt{D}$가 정수인지로 나눈 것이 아닙니다. $N = 0$이면서 $n$이 제곱수여서 $\sqrt{D} = \sqrt{n}$이 정수일 수도 있습니다. 거꾸로 이 조건들을 모두 만족하는 매개변수라고 해서 그런 그래프가 있다는 말은 아닙니다.

## 증명

:::idea
(1)은 이차식 $t^2 - (a - c)t - (k - c)$의 $t = -1, 0, k, -k$에서의 부호이다. (2)는 인접 사상의 제곱의 식을 $e_V$에 수직인 함수에 쓴다. (3)은 고윳값의 개수와 합이고, (4)는 $m_s - m_r = N/\sqrt{D}$가 정수라는 것이다.
:::

:::hint
$P(t) = t^2 - (a - c)t - (k - c)$라 하고 $P(-1)$과 $P(k)$를 매개변수의 관계로 정리해 보십시오.
:::

:::hint
$N \ne 0$이면 $\sqrt{D}$를 두 정수의 비로 적을 수 있습니다. 정수의 제곱근이 유리수이면 정수입니다.
:::

:::hint
$N = 0$이면 $(n - 1)(c - a) = 2k$입니다. $k \le n - 2$에서 $c - a$의 값은 무엇뿐입니까?
:::

:::proof
강한 정칙 그래프의 (1)에 의해 $a \le k - 1$, $c \le k$, $k(k - a - 1) = (n - k - 1)c$이고, $c = 0$인 것은 정확히 $a = k - 1$일 때이다. 이것을 아래에서 매개변수의 관계라 부른다.

**(1).** $P(t) = t^2 - (a - c)t - (k - c)$라 하자. $c \le k$이므로 $D \ge (a - c)^2 \ge 0$이다. $D = 0$이면 $a = c$이고 $k = c$이므로 $a = k$인데, 이것은 $a \le k - 1$에 어긋난다. 그러므로 정수 $D$는 $1$ 이상이다. $r + s = a - c$이고 $rs = \frac{(a - c)^2 - D}{4} = c - k$이며 $r - s = \sqrt{D} > 0$이다. 따라서 모든 실수 $t$에서 $P(t) = (t - r)(t - s)$이고, $P(t) \le 0$인 것은 정확히 $s \le t \le r$일 때이다. 매개변수의 관계에 의해
$$
\begin{aligned}
P(k) &= k(k - a - 1) + c(k + 1) \\
&= (n - k - 1)c + (k + 1)c \\
&= nc
\end{aligned}
$$
이므로 $(k - r)(k - s) = nc$이다.

$P(0) = c - k \le 0$이므로 $s \le 0 \le r$이다. $P(-1) = 1 + (a - c) - (k - c) = a - (k - 1) \le 0$이므로 $s \le -1$이다. $P(-1) = 0$인 것은 정확히 $a = k - 1$, 곧 $c = 0$일 때이고, $r \ge 0$이므로 $P(-1) = 0$인 것은 정확히 $s = -1$일 때이다. $k > 0 > s$이고 $P(k) = nc \ge 0$이므로 $k \ge r$이고, $r = k$인 것은 정확히 $nc = 0$, 곧 $c = 0$일 때이다. $s < 0$이므로 $r = 0$인 것은 정확히 $rs = 0$, 곧 $c = k$일 때이다. 끝으로
$$
\begin{aligned}
P(-k) &= k(k + a - 1) - c(k - 1) \\
&\ge k(k + a - 1) - k(k - 1) \\
&= ka \ge 0
\end{aligned}
$$
이고($k \ge 1$이고 $c \le k$이다) $-k < 0 \le r$이므로 $-k \le s$이다.

**(2).** $G$는 $k$-정칙([[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]])이므로 대칭 무게가 정하는 두 사상의 (2)의 (ii)에 의해 $\mathrm{M} e_V = k\, e_V$이다. 강한 정칙 그래프의 (3)에 의해 모든 $f \in \mathbb{R}^V$에서
$$
\begin{aligned}
&\mathrm{M}^2 f - (a - c)\mathrm{M} f - (k - c) f \\
&\quad = c\, \langle f, e_V \rangle e_V
\end{aligned}
$$
이다. $r + s = a - c$이고 $rs = -(k - c)$이므로 왼쪽은 $(\mathrm{M} - r\, i)((\mathrm{M} - s\, i)f)$이고, $\langle f, e_V \rangle = 0$이면 $0$이다.

$u = \frac{1}{\sqrt{n}} e_V$라 하면 $\lVert u \rVert = 1$이고 $\mathrm{M} u = ku$이다. $U = \operatorname{span}(u)^\perp$는 $\langle f, e_V \rangle = 0$인 $f$ 전체이다. [[ordered-eigenvalues|크기순 고윳값]]의 (6)에 의해 $\dim U = n - 1$이고 $\mathrm{M}$을 $U$로 제한한 $T' : U \to U$는 자기수반이다. $\nu$가 $T'$의 고윳값이고 $f \in U$가 고유벡터이면 $(\nu - r)(\nu - s)f = 0$이므로 $\nu$는 $r$이거나 $s$이다. $T'$의 크기순 고윳값 기저를 $w_1, \dots, w_{n-1}$이라 하자(크기순 고윳값의 (1)). $\dim \operatorname{Ker}(T' - r\, i) = m_r$이고 $\dim \operatorname{Ker}(T' - s\, i) = m_s$이므로, 같은 항목의 (2)의 (i)에 의해 고윳값이 $r$인 것이 $m_r$개, $s$인 것이 $m_s$개이고 $m_r + m_s = n - 1$이다. $r > s$이므로 앞의 $m_r$개가 $r$에, 나머지가 $s$에 속한다.

$u, w_1, \dots, w_{n-1}$은 길이가 $n$인 정규직교 열이므로 $\mathbb{R}^V$의 정규직교 기저이고, 모두 $\mathrm{M}$의 고유벡터이며, (1)의 $k \ge r > s$에 의해 고윳값이 큰 것부터 놓여 있다. 그러므로 이것은 $\mathrm{M}$의 크기순 고윳값 기저이고
$$
\begin{aligned}
&\lambda^\downarrow_1(G), \dots, \lambda^\downarrow_n(G) \\
&= k,\ r, \dots, r,\ s, \dots, s
\end{aligned}
$$
이다. 여기서 $r$은 $m_r$번, $s$는 $m_s$번 놓인다. 이것이 (3)의 마지막 주장이다. 고윳값이 $k$, $r$, $s$라는 것은 아래에서 $m_r \ge 1$, $m_s \ge 1$을 보이면 나온다. $c \ge 1$이면 (1)에 의해 $k \ne r$이므로 $k > r > s$이고, $c = 0$이면 (1)에 의해 $r = k$, $s = -1$이다.

**(3).** 닫힌 걸음, 지름과 스펙트럼의 (2)의 (i)에 의해 고윳값의 합이 $0$이므로 $k + m_r r + m_s s = 0$이다. $m_s = 0$이면 $k + (n - 1)r = 0$인데 $k \ge 1$이고 $r \ge 0$이므로 모순이다. $m_r = 0$이면 $k = -(n - 1)s \ge n - 1$이므로 $k \le n - 2$에 모순이다. 그러므로 둘 다 $1$ 이상이다. $r$과 $s$의 정의를 넣으면
$$
\begin{aligned}
0 = {} & k + \frac{(m_r + m_s)(a - c)}{2} \\
& + \frac{(m_r - m_s)\sqrt{D}}{2}
\end{aligned}
$$
이고, $m_r + m_s = n - 1$이므로 $(m_s - m_r)\sqrt{D} = 2k + (n - 1)(a - c) = N$이다. $m_s - m_r = N/\sqrt{D}$와 $m_r + m_s = n - 1$을 더하고 빼면 두 식을 얻는다.

**(4).** (i) $N \ne 0$이면 $m_s - m_r$은 $0$이 아닌 정수이고 $\sqrt{D} = \frac{N}{m_s - m_r}$은 유리수이다. [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $\sqrt{D}$는 정수이고, $D \ge 1$이므로 자연수이다. $N = \sqrt{D}\,(m_s - m_r)$이므로 $\sqrt{D}$는 $N$을 나눈다. $q = \sqrt{D}$라 하면 $q^2 - (a - c)^2 = 4(k - c)$는 짝수이다. 홀수의 제곱은 홀수이고 짝수의 제곱은 짝수이므로 $q$와 $a - c$는 둘 다 짝수이거나 둘 다 홀수이고, $(a - c) + q$와 $(a - c) - q$는 짝수이다. 그러므로 $r$과 $s$는 정수이다.

(ii) $N = 0$이면 $m_r = m_s$이고 합이 $n - 1$이므로 둘 다 $\frac{n - 1}{2}$이다. $(n - 1)(c - a) = 2k$에서 오른쪽이 양수이므로 $c - a \ge 1$이다. $k \le n - 2$이므로 $(n - 1)(c - a) \le 2(n - 2) < 2(n - 1)$이고 $c - a < 2$이다. 그러므로 $a = c - 1$이고 $n - 1 = 2k$이다. 매개변수의 관계에 넣으면 $k(k - c) = kc$이고 $k \ge 1$이므로 $k = 2c$이다. $n = 2k + 1 = 4c + 1$이고, $k \ge 1$에서 $c \ge 1$이다. $D = 1 + 4(2c - c) = 4c + 1 = n$이고 $a - c = -1$이므로 $r$, $s$가 적힌 값이다.

(iii) $r$이나 $s$가 정수가 아니면 (i)에 의해 $N = 0$이고 (ii)를 쓴다.
:::

## 예시와 반례

:::example[페테르센 그래프의 고윳값]
매개변수가 $(10, 3, 0, 1)$이면 $D = 1 + 8 = 9$이고 $N = 6 - 9 = -3$입니다. $r = \frac{-1 + 3}{2} = 1$, $s = \frac{-1 - 3}{2} = -2$이고
$$
\begin{aligned}
m_r &= \frac{1}{2}(9 + 1) = 5, \\
m_s &= \frac{1}{2}(9 - 1) = 4
\end{aligned}
$$
입니다. 고윳값의 합은 $3 + 5 - 8 = 0$이고, $(3 - 1)(3 + 2) = 10 = nc$입니다. $\sqrt{D} = 3$은 $N = -3$을 나눕니다.
:::

:::example[꼭짓점 다섯의 사이클]
매개변수가 $(5, 2, 0, 1)$이면 $D = 1 + 4 = 5$, $N = 4 - 4 = 0$입니다. $c = 1$에서 (4)의 (ii)의 꼴이고, $r = \frac{-1 + \sqrt{5}}{2}$와 $s = \frac{-1 - \sqrt{5}}{2}$가 두 번씩 나옵니다. $r$과 $s$는 정수가 아닙니다. 변이 $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 0\}$인 그래프가 이 매개변수를 갖습니다.
:::

:::example[연결 그래프가 아닌 경우]
꼭짓점 셋의 완전그래프 둘을 나란히 놓은 그래프는 강한 정칙 그래프의 (4)의 (iii)에 의해 매개변수가 $(6, 2, 1, 0)$입니다. $D = 1 + 8 = 9$, $N = 4 + 5 = 9$이고 $r = 2 = k$, $s = -1$입니다. $m_r = \frac{1}{2}(5 - 3) = 1$, $m_s = \frac{1}{2}(5 + 3) = 4$이므로 고윳값은 $2, 2, -1, -1, -1, -1$입니다. $k = 2$가 두 번 나오는데, 하나는 $e_V$이고 $m_r$이 세는 것은 한쪽에서 $1$, 다른 쪽에서 $-1$인 함수입니다.
:::

:::counterexample[세기로는 막히지 않는 매개변수 둘]
$(17, 4, 0, 1)$은 강한 정칙 그래프의 (1)을 만족합니다. $4 \cdot 3 = 12 \cdot 1$입니다. 꼭짓점의 수와 차수의 곱 $17 \cdot 4$가 짝수라 악수 보조정리에도 걸리지 않습니다. 그러나 $D = 1 + 12 = 13$은 제곱수가 아니고 $N = 8 - 16 = -8 \ne 0$이므로 (4)의 (i)에 의해 이런 그래프는 없습니다.

$(21, 8, 1, 4)$도 $8 \cdot 6 = 12 \cdot 4$로 (1)을 만족하고 $21 \cdot 8$은 짝수입니다. 이번에는 $D = 9 + 16 = 25$라 $\sqrt{D} = 5$가 정수이고 $r = 1$, $s = -4$도 정수입니다. 그러나 $N = 16 - 60 = -44$는 $5$로 나누어떨어지지 않으므로 역시 없습니다. $\sqrt{D}$가 정수라는 것만으로는 충분하지 않습니다.
:::

## 확인 질문

:::check[$c = k$인 강한 정칙 그래프의 고윳값은 무엇인가?]
(1)에 의해 $r = 0$이고 $s = a - k$입니다. $(k - 0)(k - s) = nk$에서 $s = k - n$이기도 하므로 $a = 2k - n$입니다. 꼭짓점 넷의 사이클은 $(4, 2, 0, 2)$이고 고윳값이 $2, 0, 0, -2$입니다.
:::

:::check[꼭짓점의 수가 짝수인 강한 정칙 그래프에서 $r$이 무리수일 수 있는가?]
없습니다. $r$이 정수가 아니면 (4)의 (iii)에 의해 $n = 4c + 1$이고 이것은 홀수입니다.
:::
