---
title: 오차가 있는 연립 합동식과 암호
title_en: Learning with Errors and Encryption
aliases: [LWE, LWE 암호, 레게브 암호, 오차가 있는 학습 문제, learning with errors, Regev encryption]
kind: theorem
field: computer-science
msc: ["94A60", "11H06"]
level: undergrad
summary: "오차를 조금 섞은 연립 합동식을 공개 열쇠로 하여 한 비트를 감추는 암호를 정하고, 오차의 절댓값의 합이 법의 약 4 분의 1 보다 작으면 언제나 바르게 풀린다는 것을 증명한다. 공개된 벡터는 격자의 점 가까이에 있고, 좋은 기저를 알면 오차를 걷어 낼 수 있다."
proof: full
requires: [congruence-modulo-n, floor-function, lattices-from-linear-congruences, gram-schmidt-of-a-lattice-basis, nearest-plane-algorithm, congruence-arithmetic, orthonormal-list]
sources:
  - ref: peikert-lattices-in-cryptography
    loc: "lec13, Search Version, LWE as a Lattice Problem, Cryptosystem, Correctness 절, lec13 - Learning With Errors.tex:73–99, 133–147, 287–343"
    checked: original
    note: "출처의 암호는 짧은 벡터가 비밀 열쇠이고 암호문에 오차를 섞는 판으로, 레게브의 처음 암호와 서로 쌍대를 이룬다고 적는다. 이 항목은 공개 열쇠에 오차를 섞는 쪽을 쓴다. 출처는 오차를 확률분포에서 뽑고 바르게 풀릴 확률을 말하며, 이 항목은 오차의 절댓값의 합에 조건을 두어 언제나 바르게 풀린다고 말한다. 공개된 벡터를 격자에 가까운 점으로 보는 것은 LWE as a Lattice Problem 절에 있다. 안전성은 다루지 않는다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장, chapter02-basis-reduction.tex:548–669"
    checked: original
    note: "(3)이 쓰는 가까운 평면 알고리즘이 있는 곳이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$, $q$는 자연수이고 $A$는 성분이 모두 정수인 $n \times m$ 행렬이다. 합동은 [[congruence-modulo-n|법 q 합동]]이고 벡터의 합동은 자리마다의 합동이다. $\lfloor \cdot \rfloor$는 [[floor-function|바닥 함수]]이다. 정수 $c$에 대하여 $c$에서 가장 가까운 $q$의 배수까지의 거리를 $\lVert c \rVert_q$로 쓴다. 곧 $\lVert c \rVert_q$는 모든 정수 $j$에 대한 $|c - jq|$의 최솟값이다.

**열쇠.** 비밀 열쇠는 $s \in \mathbb{Z}^n$이다. 작은 정수벡터 $e = (e_1, \dots, e_m)$을 **오차**로 하여
$$
y \equiv A^Ts + e \pmod q
$$
인 $y \in \mathbb{Z}^m$을 잡고, $(A, y)$를 공개한다.

**암호화.** 한 비트 $\mu \in \{0, 1\}$을 감추려면 $x \in \{0, 1\}^m$을 고르고
$$
\begin{aligned}
u &\equiv Ax \pmod q, \\
v &\equiv \langle y, x \rangle + \mu\Bigl\lfloor \frac{q}{2} \Bigr\rfloor \pmod q
\end{aligned}
$$
인 $u \in \mathbb{Z}^n$, $v \in \mathbb{Z}$를 암호문으로 보낸다.

**복호화.** $c = v - \langle s, u \rangle$를 계산하여 $2\lVert c \rVert_q < \bigl\lfloor \frac{q}{2} \bigr\rfloor$이면 $0$, 아니면 $1$로 읽는다.

$E = |e_1| + \cdots + |e_m|$으로 둔다. 다음이 성립한다.

1. (남는 것은 오차뿐이다) $c \equiv \langle e, x \rangle + \mu\bigl\lfloor \frac{q}{2} \bigr\rfloor \pmod q$이고 $|\langle e, x \rangle| \le E$이다.
2. (바르게 풀린다) $2E < \bigl\lfloor \frac{q}{2} \bigr\rfloor$이면, 모든 $\mu \in \{0, 1\}$과 $x \in \{0, 1\}^m$에서 복호화의 결과는 $\mu$이다.
3. (격자에 가까운 점) $\mathfrak{L}_q(A)$를 [[lattices-from-linear-congruences|연립 합동식이 정하는 격자]]의 것이라 하면 $y - e \in \mathfrak{L}_q(A)$이다. $b_1, \dots, b_m$이 $\mathfrak{L}_q(A)$의 $\mathbb{Z}$-기저이고 $\tilde{b}_1, \dots, \tilde{b}_m$이 그 [[gram-schmidt-of-a-lattice-basis|그람–슈미트 열]]이며, 모든 $i$에서 $\lVert e \rVert < \frac{1}{2}\lVert \tilde{b}_i \rVert$이면, $y$와 이 기저에 [[nearest-plane-algorithm|가까운 평면 알고리즘]]을 쓴 결과는 $y - e$이다.
:::

:::english
$n$, $m$, $q$ are natural numbers and $A$ is an $n \times m$ matrix with integer entries. Congruences are modulo $q$, coordinatewise for vectors. $\lfloor \cdot \rfloor$ is the floor function. For an integer $c$ let $\lVert c \rVert_q$ be the distance from $c$ to the nearest multiple of $q$, that is, the minimum of $|c - jq|$ over all integers $j$.

**Keys.** The secret key is $s \in \mathbb{Z}^n$. With a small integer vector $e = (e_1, \dots, e_m)$ as **error**, take $y \in \mathbb{Z}^m$ with
$$
y \equiv A^Ts + e \pmod q
$$
and publish $(A, y)$.

**Encryption.** To hide a bit $\mu \in \{0, 1\}$, choose $x \in \{0, 1\}^m$ and send as ciphertext $u \in \mathbb{Z}^n$ and $v \in \mathbb{Z}$ with
$$
\begin{aligned}
u &\equiv Ax \pmod q, \\
v &\equiv \langle y, x \rangle + \mu\Bigl\lfloor \frac{q}{2} \Bigr\rfloor \pmod q.
\end{aligned}
$$

**Decryption.** Compute $c = v - \langle s, u \rangle$, and read $0$ if $2\lVert c \rVert_q < \bigl\lfloor \frac{q}{2} \bigr\rfloor$ and $1$ otherwise.

Put $E = |e_1| + \cdots + |e_m|$. The following hold.

1. (Only the error remains) $c \equiv \langle e, x \rangle + \mu\bigl\lfloor \frac{q}{2} \bigr\rfloor \pmod q$ and $|\langle e, x \rangle| \le E$.
2. (Correct decryption) If $2E < \bigl\lfloor \frac{q}{2} \bigr\rfloor$, then the result of decryption is $\mu$ for all $\mu \in \{0, 1\}$ and $x \in \{0, 1\}^m$.
3. (A point close to a lattice) With $\mathfrak{L}_q(A)$ as in the entry on lattices defined by linear congruences, $y - e \in \mathfrak{L}_q(A)$. If $b_1, \dots, b_m$ is a $\mathbb{Z}$-basis of $\mathfrak{L}_q(A)$ with Gram–Schmidt sequence $\tilde{b}_1, \dots, \tilde{b}_m$ and $\lVert e \rVert < \frac{1}{2}\lVert \tilde{b}_i \rVert$ for all $i$, then the nearest plane algorithm applied to $y$ and this basis outputs $y - e$.
:::

## 직관

오차가 없으면 $y \equiv A^Ts$는 보통의 연립 합동식이고, 소거법으로 $s$를 찾는 일은 어렵지 않습니다. 식마다 작은 오차를 섞으면 사정이 달라집니다. 소거하느라 식을 더하고 곱하는 동안 오차도 함께 커져서 답을 덮어 버립니다.

이 암호는 오차를 조금만 쌓이게 합니다. $x$가 $0$과 $1$로 되어 있으므로 $\langle y, x \rangle$는 공개된 식 몇 개를 그냥 더한 것이고, 쌓이는 오차는 $E$ 이하입니다. 비트 $1$은 $q$의 절반쯤 되는 큰 수로 적습니다. 비밀 $s$를 아는 사람이 $\langle s, u \rangle$를 빼면 작은 오차와 비트만 남으므로, 남은 것이 $0$에 가까운지 $q$의 절반에 가까운지만 보면 됩니다.

(3)은 이 암호를 격자의 말로 읽은 것입니다. 공개된 $y$는 격자 $\mathfrak{L}_q(A)$의 점에서 오차만큼 벗어난 점입니다. 그러므로 $y$에서 $s$를 알아내려는 사람은 가장 가까운 격자점을 찾는 문제를 만납니다. 그람–슈미트 열이 모두 긴 기저를 알면 그 일이 쉽습니다. 이 항목은 그런 기저를 찾기 어렵다거나 이 암호가 안전하다고 주장하지 않습니다.

## 증명

:::idea
$\langle A^Ts, x \rangle = \langle s, Ax \rangle$이므로 비밀이 든 항이 서로 지워집니다. 나머지는 $q$의 절반쯤 되는 수와 작은 오차를 가리는 부등식입니다.
:::

:::hint
$\delta$가 정수이고 $|\delta| \le E$이면 $\bigl\lfloor \frac{q}{2} \bigr\rfloor + \delta$는 $0$과 $q$에서 각각 얼마 이상 떨어져 있습니까?
:::

:::proof
**1의 증명.** $\langle A^Ts, x \rangle = \langle s, Ax \rangle$이고 합동은 덧셈, 뺄셈, 곱셈과 양립하므로([[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]의 (1), (2), (4))
$$
\begin{aligned}
c &\equiv \langle A^Ts + e, x \rangle + \mu\Bigl\lfloor \frac{q}{2} \Bigr\rfloor - \langle s, Ax \rangle \\
&= \langle e, x \rangle + \mu\Bigl\lfloor \frac{q}{2} \Bigr\rfloor \pmod q
\end{aligned}
$$
이다. $x_i \in \{0, 1\}$이므로 $|\langle e, x \rangle| \le |e_1|x_1 + \cdots + |e_m|x_m \le E$이다.

**2의 증명.** $h = \bigl\lfloor \frac{q}{2} \bigr\rfloor$, $\delta = \langle e, x \rangle$로 두자. $\lVert c \rVert_q$는 $c$를 법 $q$로 합동인 수로 바꾸어도 그대로이므로, (1)에 의해 $\delta + \mu h$에서 계산하면 된다.

$\mu = 0$이면 $\lVert c \rVert_q = \lVert \delta \rVert_q \le |\delta| \le E$이고 $2E < h$이므로 결과는 $0$이다.

$\mu = 1$이라 하자. $j \le 0$이면 $h + \delta - jq \ge h - E$이고, $j \ge 1$이면 $jq - h - \delta \ge q - h - E \ge h - E$이다($2h \le q$이기 때문이다). $h - E > 0$이므로 $\lVert c \rVert_q \ge h - E$이고, $2(h - E) = 2h - 2E > h$이므로 결과는 $1$이다.

**3의 증명.** $y - e \in \mathbb{Z}^m$이고 $y - e \equiv A^Ts$이므로 $y - e \in \mathfrak{L}_q(A)$이다. $e = \alpha_1\tilde{b}_1 + \cdots + \alpha_m\tilde{b}_m$으로 쓰면 [[orthonormal-list|직교하는 열]]의 (3)에 의해 모든 $i$에서 $\alpha_i^2\lVert \tilde{b}_i \rVert^2 \le \lVert e \rVert^2 < \frac{1}{4}\lVert \tilde{b}_i \rVert^2$이므로 $|\alpha_i| < \frac{1}{2}$이다. $e = y - (y - e)$이므로 $y - e$는 가까운 평면 알고리즘의 (1)의 성질을 가진 격자의 원소이고, 그런 원소는 알고리즘의 결과뿐이다.
:::

## 예시와 반례

:::example[$q = 17$, $A = (3\ \ 7\ \ 11\ \ 2)$, $s = 5$]
$A^Ts = (15, 35, 55, 10)$이고 오차를 $e = (1, 0, -1, 1)$로 두면 법 $17$로 $y = (16, 1, 3, 11)$입니다. $E = 3$이고 $\bigl\lfloor \frac{17}{2} \bigr\rfloor = 8$이므로 $2E = 6 < 8$입니다. $\mu = 1$을 $x = (1, 1, 0, 1)$로 감추면 $u = 3 + 7 + 2 = 12$이고 $v = 16 + 1 + 11 + 8 = 36$이므로 $v$를 $2$로 보냅니다. 받은 사람은 $c = 2 - 5 \cdot 12 = -58$을 계산합니다. $-58 + 68 = 10$이고 $10$에서 가장 가까운 $17$의 배수까지의 거리는 $7$입니다. $2 \cdot 7 \ge 8$이므로 $1$로 읽습니다.
:::

:::counterexample[오차가 큰 $e = (2, 1, 1, 1)$]
위와 같은 $q$, $A$, $s$에서 $E = 5$이고 $2E = 10$은 $8$보다 작지 않습니다. $\mu = 0$을 $x = (1, 1, 1, 1)$로 감추면 $c$는 $\langle e, x \rangle = 5$와 합동이고 $2 \cdot 5 \ge 8$이므로 $1$로 잘못 읽습니다.
:::

## 확인 질문

:::check[$x = 0$으로 암호화하면 어떻게 되는가?]
$u = 0$이고 $v$는 $\mu\bigl\lfloor \frac{q}{2} \bigr\rfloor$입니다. 바르게 풀리기는 하지만 비밀 열쇠가 없는 사람도 $\mu$를 바로 읽습니다. 바르게 풀린다는 것과 감추어진다는 것은 다른 성질입니다.
:::

:::check[(2)의 조건을 만족하는 $q$ 가운데 가장 작은 것은 무엇인가?]
$E = 0$이면 $\bigl\lfloor \frac{q}{2} \bigr\rfloor > 0$이면 되므로 $q = 2$입니다. $E = 1$이면 $\bigl\lfloor \frac{q}{2} \bigr\rfloor \ge 3$이어야 하므로 $q = 6$입니다. 일반으로 $q = 4E + 2$입니다.
:::
