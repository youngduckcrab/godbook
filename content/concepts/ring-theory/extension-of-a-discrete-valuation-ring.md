---
title: 유한 확대로 늘인 이산 값매김환
title_en: Extension of a Discrete Valuation Ring to a Finite Extension
aliases: [이산 값매김의 연장, 분기 지수, 값매김의 연장, extension of a discrete valuation, ramification index]
kind: theorem
field: ring-theory
msc: ["13F30", "13B22", "12J20"]
level: undergrad
summary: 표수가 영인 체의 이산 값매김환은 유한 확대체의 이산 값매김환으로 늘어난다. 정수적 폐포를 소 아이디얼에서 국소화하면 되고, 값매김은 자연수 배가 되며 잉여체는 유한 확대가 된다.
requires: [discrete-valuation-ring, characterizations-of-discrete-valuation-rings, local-ring, ring-of-fractions, ideals-of-a-ring-of-fractions, integrally-closed-domain, integral-closure-in-a-ring, integral-element-over-a-ring, lying-over-and-going-up, incomparability-in-integral-extensions, permanence-of-the-maximal-condition, generated-submodule, derivation-on-a-finite-extension, primitive-element-theorem, finite-extension-is-algebraic, factor-theorem-for-polynomials, invertible-matrix-over-a-field, adjugate-over-a-commutative-ring, extension-field, characteristic-of-a-ring, order-at-an-irreducible-polynomial]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "절 Around Krull-Akizuki, Lemma 00PH, algebra.tex:29329–29356; 절 Japanese rings, Lemma 032L, algebra.tex:45299–45331"
    checked: original
    note: "00PH 는 체가 아닌 뇌터 국소 정역이 유한생성 확대체의 이산 값매김환에 지배된다는 것이다. 정수적 폐포를 잡고 소 아이디얼에서 국소화하는 길이 같다. 출처는 정수적 폐포가 뇌터 환임을 크룰–아키즈키 정리로 얻고, 여기서는 표수가 0 이므로 정수적 폐포가 유한생성 가군임을 직접 보인다. 이 사실이 032L 이며, 출처의 증명은 대각합의 쌍선형형식이 비퇴화라는 것을 쓴다. 여기서는 같은 대각합을 켤레의 합으로 적고 켤레의 거듭제곱으로 된 행렬과 크라메르 공식으로 분모를 어림한다. (3)의 비례식과 (4)는 두 보조정리의 진술에는 들어 있지 않다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
이산 값매김, 이산 값매김환, 균등화원, 이산 값매김 $v$에서 만든 환 $D_v$, 이산 값매김환의 값매김은 [[discrete-valuation-ring|이산 값매김환]]의 것이고, 잉여체는 [[local-ring|국소환]]의 것이다. 정수적 폐포는 [[integral-closure-in-a-ring|정수적 폐포]], "소 아이디얼 위에 있다"는 [[lying-over-and-going-up|누워 있기와 올라가기]], 유한생성 가군은 [[generated-submodule|유한생성 가군]], 유한 확대는 [[extension-field|확대체]]의 것이다.

$M$이 [[characteristic-of-a-ring|표수]]가 $0$인 체이고 $v$가 $M$의 이산 값매김이라 하자. $O = D_v$, $\mathfrak{m} = \{0\} \cup \{x \in M^{\times} : v(x) \ge 1\}$이고 $s \in M$은 $v(s) = 1$인 원소이다. 곧 $s$는 $O$의 균등화원이고 $\mathfrak{m} = sO$이다. $L$이 $M$의 유한 확대이고 $B$가 $L$ 안의 $O$의 정수적 폐포라 하자.

1. (**정수적 폐포는 유한생성**) $L$의 모든 원소는 $b \in B$와 정수 $k \ge 0$으로 $bs^{-k}$로 쓰인다. $B$는 유한생성 $O$-가군이고, 환 $B$는 극대 조건을 갖는 정수적으로 닫힌 정역이다.
2. (**늘인 환**) $\mathfrak{m}$ 위에 있는 $B$의 소 아이디얼이 있다. $Q$가 그런 소 아이디얼이면
   $$
   \begin{aligned}
   W = \{bc^{-1} : {}&b \in B, \\
   &c \in B,\ c \notin Q\}
   \end{aligned}
   $$
   는 $L$의 부분환이고 이산 값매김환이며, $L$의 모든 원소는 $W$의 두 원소의 몫이다. $W$의 극대 아이디얼 $\mathfrak{m}_W$는 $b \in Q$, $c \in B$, $c \notin Q$인 $bc^{-1}$ 전체이고
   $$
   \begin{aligned}
   \mathfrak{m}_W \cap B &= Q, \\
   W \cap M &= O, \\
   \mathfrak{m}_W \cap M &= \mathfrak{m}
   \end{aligned}
   $$
   이다.
3. (**값매김은 몇 배가 된다**) $w$가 $W$의 값매김이고 $e = w(s)$라 하자. $e \ge 1$이고, 모든 $x \in M^{\times}$에서 $w(x) = e\,v(x)$이다.
4. (**잉여체**) $c + \mathfrak{m}$을 $c + \mathfrak{m}_W$로 보내는 함수 $O/\mathfrak{m} \to W/\mathfrak{m}_W$는 단사인 환 준동형이고, 체 $W/\mathfrak{m}_W$는 그 상의 유한 확대이다.
:::

:::english
Discrete valuations, discrete valuation rings, uniformizers, the ring $D_v$ of a discrete valuation $v$ and the valuation of a discrete valuation ring are those of the item on discrete valuation rings, and residue fields are those of local rings. Integral closures, primes lying over a prime, finitely generated modules and finite extensions have their usual meaning.

Let $M$ be a field of characteristic $0$ and $v$ a discrete valuation of $M$. Put $O = D_v$ and $\mathfrak{m} = \{0\} \cup \{x \in M^{\times} : v(x) \ge 1\}$, and let $s \in M$ satisfy $v(s) = 1$; that is, $s$ is a uniformizer of $O$ and $\mathfrak{m} = sO$. Let $L$ be a finite extension of $M$ and $B$ the integral closure of $O$ in $L$.

1. (**The integral closure is finitely generated**) Every element of $L$ is $bs^{-k}$ for some $b \in B$ and some integer $k \ge 0$. $B$ is a finitely generated $O$-module, and the ring $B$ is an integrally closed domain satisfying the maximal condition.
2. (**The extended ring**) There is a prime ideal of $B$ lying over $\mathfrak{m}$. If $Q$ is such a prime ideal, then
   $$
   \begin{aligned}
   W = \{bc^{-1} : {}&b \in B, \\
   &c \in B,\ c \notin Q\}
   \end{aligned}
   $$
   is a subring of $L$ and a discrete valuation ring, and every element of $L$ is a quotient of two elements of $W$. The maximal ideal $\mathfrak{m}_W$ of $W$ consists of all $bc^{-1}$ with $b \in Q$, $c \in B$, $c \notin Q$, and
   $$
   \begin{aligned}
   \mathfrak{m}_W \cap B &= Q, \\
   W \cap M &= O, \\
   \mathfrak{m}_W \cap M &= \mathfrak{m}.
   \end{aligned}
   $$
3. (**The valuation gets multiplied**) Let $w$ be the valuation of $W$ and $e = w(s)$. Then $e \ge 1$, and $w(x) = e\,v(x)$ for every $x \in M^{\times}$.
4. (**Residue fields**) The map $O/\mathfrak{m} \to W/\mathfrak{m}_W$ sending $c + \mathfrak{m}$ to $c + \mathfrak{m}_W$ is an injective ring homomorphism, and the field $W/\mathfrak{m}_W$ is a finite extension of its image.
:::

## 직관

이산 값매김은 원소마다 "$s$로 몇 번 나누어지는가"를 재는 자입니다. 체를 $M$에서 $L$로 넓히면 $s$ 자신이 더 잘게 쪼개질 수 있습니다. 예컨대 $\sqrt{s}$를 붙이면 $s$는 $\sqrt{s}$로 두 번 나누어집니다. 센티미터 자를 밀리미터 자로 바꾸면 같은 길이의 눈금 수가 모두 열 배가 되듯이, 새 자로 재면 $M$의 원소의 값이 모두 같은 배수 $e$만큼 커집니다.

새 자를 만드는 재료는 정수적 폐포 $B$입니다. $B$는 $L$의 원소 가운데 "분모에 $s$가 없는" 것들인데, $\mathfrak{m}$ 위에 소 아이디얼이 여럿이면 자가 여러 개 생깁니다. 그 가운데 하나 $Q$를 골라 $Q$ 밖의 원소로 나누기를 허락하면 자 하나가 남습니다.

어려운 곳은 $B$가 너무 크지 않다는 것입니다. $B$의 원소를 $1, \theta, \theta^2, \dots$의 일차결합으로 쓰면 계수에 분모가 생길 수 있습니다. 켤레를 모두 모아 연립일차방정식을 풀면, 그 분모가 원소와 상관없이 정해진 하나의 $\Delta$를 나눈다는 것이 드러납니다.

## 증명

:::idea
$L = M(\theta)$, $\theta \in B$로 쓰고 켤레의 합 $S(x)$를 만든다. $x \in B$이면 $S(x\theta^j)$는 모두 $O$에 있으므로, 크라메르 공식이 $\Delta B \subseteq \sum O\theta^j$를 준다. 그래서 $B$는 유한생성이고, $B$를 $Q$에서 국소화한 환은 소 아이디얼이 둘뿐인 정수적으로 닫힌 정역이라 이산 값매김환이다.
:::

:::hint
1. $x \in L$의 최소다항식의 계수의 분모를 $s^k$로 없애면 $s^kx$는 정수적입니다.
2. $x = \sum_j c_j\theta^j$에서 $S(x\theta^i)$를 $c_j$로 나타내 봅시다. 계수행렬은 $x$와 무관합니다.
3. $B$의 $0$이 아닌 소 아이디얼 가운데 $Q$에 포함되는 것은 $Q$뿐이라는 것을 비교 불가능성으로 보입시다.
:::

:::proof
$O$는 [[discrete-valuation-ring|이산 값매김환]]의 (3)에 의해 이산 값매김환이고 $M$의 원소는 $O$의 두 원소의 몫이다. $O$는 그 (4)의 (ii)에 의해 주 아이디얼 정역이고 극대 조건을 갖는다. 그러므로 [[integrally-closed-domain|정수적으로 닫힌 정역]]의 (3)과 (1)에 의해, $O$ 위에서 정수적인 $M$의 원소는 $O$에 속한다. 곧 $M$은 $O$ 위에서 정수적인 새 원소를 갖지 않는다.

**1단계: 분모 없애기.** $x \in L$이라 하자. $x$는 $M$ 위에서 대수적이므로([[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (3)) $d \ge 1$과 $c_0, \dots, c_{d-1} \in M$으로 $x^d + \sum_{j<d} c_jx^j = 0$이다. $0$이 아닌 모든 $c_j$에서 $v(c_j) \ge -k$인 정수 $k \ge 0$을 잡고 $s^{kd}$를 곱하면
$$
\begin{aligned}
&(s^kx)^d \\
&\quad + \sum_{j=0}^{d-1} s^{k(d-j)}c_j\,(s^kx)^j = 0
\end{aligned}
$$
이다. $d - j \ge 1$이므로 계수는 $O$에 있고, $s^kx \in B$이다. (1)의 첫 문장이 증명되었다.

**2단계: 켤레의 합.** $M$에 모든 원소의 미분이 $0$인 미분을 주면 $M$은 표수 $0$인 미분체이다. [[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]의 (1)과 (4)를 여기에 쓰면, $L$의 확대체 $E$로서 $M$의 유한 확대이고 $M$ 위의 어떤 다항식의 분해체인 것이 있으며, $G = \operatorname{Aut}(E/M)$은 유한군이고 $G$의 모든 원소가 고정하는 $E$의 원소는 $M$에 속한다.

$L = M(\theta)$인 $\theta \in B$가 있다. 실제로 [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (5)에 의해 $L$은 $M$에 대수적 원소 유한 개를 붙인 체이다. $L = M$이면 $1$을 붙였다고 보아 그 개수는 $1$ 이상으로 한다. 이 원소들은 분해체 $E$에 있으므로 [[primitive-element-theorem|원시원 정리]]의 (2)와 (1)에 의해 $L = M(\theta_0)$이다. 1단계로 $\theta = s^k\theta_0 \in B$를 잡으면 $M(\theta) = L$이다.

$m$을 $\theta$의 $M$ 위의 최소다항식, $n = \deg m$이라 하고, 집합 $\{\sigma(\theta) : \sigma \in G\}$의 서로 다른 원소를 $\theta_1, \dots, \theta_r$이라 하자. $G$의 원소는 이 집합을 치환하므로 다항식 $(X - \theta_1) \cdots (X - \theta_r)$의 계수는 $G$가 고정하고, 따라서 $M$에 속한다. 이 다항식은 $\theta$를 근으로 가지므로 $r \ge n$이다. 한편 $\sigma(m(\theta)) = m(\sigma(\theta))$이므로 $\theta_i$는 모두 $m$의 근이고 $r \le n$이다([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)). 그러므로 $r = n$이다.

$i = 1, \dots, n$마다 $\tau_i(\theta) = \theta_i$인 $\tau_i \in G$를 고르고, $x \in L$에 대하여
$$
S(x) = \sum_{i=1}^{n} \tau_i(x) \in E
$$
로 둔다. $\sigma \in G$이면 $\sigma(\theta_i) = \theta_{i'}$인 $i'$이 있고 $i$를 $i'$으로 보내는 함수는 $\{1, \dots, n\}$의 치환이다. $\sigma\tau_i$와 $\tau_{i'}$은 $M$의 원소를 고정하고 $\theta$에서 값이 같으므로 $L = M(\theta)$ 위에서 같다. 따라서 $\sigma(S(x)) = S(x)$이고 $S(x) \in M$이다. $x \in B$이면 $\tau_i(x)$는 $O$ 위에서 정수적이고([[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (6)), 합도 그렇다([[integral-closure-in-a-ring|정수적 폐포와 추이성]]의 (1)). $S(x)$는 $O$ 위에서 정수적인 $M$의 원소이므로 처음에 본 것에 의해
$$
x \in B \ \text{이면} \ S(x) \in O
$$
이다. $S$는 덧셈을 지키고, $c \in M$이면 $S(cx) = c\,S(x)$이다.

**3단계: 분모의 상한.** $j, k = 1, \dots, n$에서 $T_{j,k} = S(\theta^{j+k-2})$로 둔 $n \times n$ 행렬을 $T$라 하자. $\theta^{j+k-2} \in B$이므로 $T$의 성분은 $O$에 있다. $(i, k)$ 성분이 $\theta_i^{\,k-1}$인 $E$ 위의 행렬을 $V$라 하면 $\tau_i(\theta^{j+k-2}) = \theta_i^{\,j-1}\theta_i^{\,k-1}$이므로 $T = V^TV$이다. $x_1, \dots, x_n \in E$이고 $V(x_1, \dots, x_n)^T = 0$이면 다항식 $\sum_{k=1}^{n} x_kX^{k-1}$은 서로 다른 $n$개의 근 $\theta_1, \dots, \theta_n$을 갖는다. $0$이 아니면 차수가 $n - 1$ 이하이므로 근의 개수의 상한에 어긋나고, 따라서 모든 $x_k = 0$이다. [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)와 (5)에 의해 $V$, $V^T$, $T$는 가역이다. $\Delta = \det T$로 두면 $\Delta \in O$이고 $\Delta \ne 0$이다([[adjugate-over-a-commutative-ring|수반행렬과 가역성]]의 (3)).

$x \in B$라 하고 $x = \sum_{k=1}^{n} c_k\theta^{k-1}$, $c_k \in M$으로 쓰자. $j = 1, \dots, n$마다
$$
S(x\theta^{j-1}) = \sum_{k=1}^{n} T_{j,k}c_k
$$
이고, $x\theta^{j-1} \in B$이므로 왼쪽은 $O$에 있다. 크라메르 공식([[adjugate-over-a-commutative-ring|수반행렬과 가역성]]의 (5))에 의해 $\Delta c_k$는 성분이 모두 $O$에 있는 행렬의 행렬식이므로 $\Delta c_k \in O$이다. 그러므로
$$
\begin{aligned}
\Delta B \subseteq N, \quad N = \sum_{k=1}^{n} O\theta^{k-1}
\end{aligned}
$$
이다. $O$가 극대 조건을 가지므로 유한생성 가군 $N$의 부분가군 $\Delta B$는 유한생성이다([[permanence-of-the-maximal-condition|극대 조건의 유전]]의 (3)의 (ii)). $\Delta b_1, \dots, \Delta b_p$가 $\Delta B$를 생성하면 $\Delta \ne 0$이므로 $b_1, \dots, b_p$가 $B$를 생성한다. 같은 항목의 (5)에 의해 환 $B$는 극대 조건을 갖는다. $B$는 [[integrally-closed-domain|정수적으로 닫힌 정역]]의 (7)에 의해 정수적으로 닫힌 정역이다. (1)이 증명되었다.

**4단계: (2).** $\mathfrak{m}$은 $O$의 소 아이디얼이고, $B$는 $O$의 정수적 확대이며 극대 조건을 가지므로, [[lying-over-and-going-up|누워 있기와 올라가기]]의 (2)에 의해 $\mathfrak{m}$ 위에 $B$의 소 아이디얼이 있다. $Q$를 그런 것이라 하자. $s \in \mathfrak{m} \subseteq Q$이므로 $Q \ne \{0\}$이다.

$B_Q$를 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (7)의 (i)의 분수환이라 하자. $B$는 체 $L$의 부분환이므로, $\frac{b}{c} = \frac{b_1}{c_1}$인 것은 정확히 $bc_1 = b_1c$일 때이고(그 (1)의 (ii)), 이것은 $L$에서 $bc^{-1} = b_1c_1^{-1}$이라는 것과 같다. 그러므로 $\frac{b}{c}$를 $bc^{-1}$로 보내는 함수 $B_Q \to L$은 잘 정해진 단사 환 준동형이고 그 상이 $W$이다. $W$는 $L$의 부분환이고 $B_Q$와 동형이다. 1단계에 의해 $L$의 원소는 $b, s^k \in B \subseteq W$의 몫 $bs^{-k}$이다.

$B_Q$가 이산 값매김환임을 [[characterizations-of-discrete-valuation-rings|이산 값매김환의 특징짓기]]의 (라)로 보인다. $B_Q$는 정역이고, 국소환이며 극대 아이디얼이 $QB_Q$이고([[local-ring|국소환]]의 (4)), 극대 조건을 갖는다([[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (7)의 (i)). $\frac{s}{1} \in QB_Q$는 $0$이 아니므로 $B_Q$는 체가 아니다. $B_Q$는 정수적으로 닫힌 정역이다([[integrally-closed-domain|정수적으로 닫힌 정역]]의 (4)). $B_Q$의 소 아이디얼은 $Q' \subseteq Q$인 $B$의 소 아이디얼 $Q'$에 대한 $Q'B_Q$이다([[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (3)의 (iii)). $Q' \ne \{0\}$이면 [[incomparability-in-integral-extensions|정수적 확대의 비교 불가능성]]의 (4)에 의해 $Q' \cap O \ne \{0\}$이고, $O$의 $\{0\}$이 아닌 소 아이디얼은 $\mathfrak{m}$뿐이므로([[discrete-valuation-ring|이산 값매김환]]의 (4)의 (iii)) $Q' \cap O = \mathfrak{m} = Q \cap O$이다. 같은 비교 불가능성의 (2)에 의해 $Q' = Q$이다. 따라서 $B_Q$의 소 아이디얼은 $\{0\}$과 $QB_Q$뿐이고, (라)가 성립한다. $B_Q$와 동형인 $W$도 이산 값매김환이다.

$\mathfrak{m}_W$는 $QB_Q$의 상이므로 진술의 꼴이다. $b \in B$가 $W$의 가역원인 것은 정확히 $b \notin Q$일 때이므로([[local-ring|국소환]]의 (4)) $\mathfrak{m}_W \cap B = Q$이다. $O \subseteq B \subseteq W$이다. $x \in M$이고 $x \notin O$이면 $v(x^{-1}) \ge 1$이므로 $x^{-1} \in \mathfrak{m} \subseteq Q \subseteq \mathfrak{m}_W$이고, $x^{-1}$은 $W$의 가역원이 아니므로 $x \notin W$이다. 그러므로 $W \cap M = O$이다. 또 $\mathfrak{m}_W \cap M = \mathfrak{m}_W \cap O = Q \cap O = \mathfrak{m}$이다.

**5단계: (3).** $s \in \mathfrak{m}_W$이고 $s \ne 0$이므로 $e = w(s) \ge 1$이다. $x \in M^{\times}$이고 $k = v(x)$이면 $u = xs^{-k}$는 $v(u) = 0$이므로 $u, u^{-1} \in O \subseteq W$이고 $w(u) = 0$이다. 따라서 $w(x) = w(u) + k\,w(s) = e\,v(x)$이다.

**6단계: (4).** 포함 $O \to W$와 $W \to W/\mathfrak{m}_W$의 합성은 핵이 $O \cap \mathfrak{m}_W = \mathfrak{m}$인 환 준동형이므로 진술의 함수는 단사 환 준동형이다. 그 상을 $k_0$이라 하자. $\mathfrak{m}$이 $O$의 극대 아이디얼이므로 $Q$는 $B$의 극대 아이디얼이다([[incomparability-in-integral-extensions|정수적 확대의 비교 불가능성]]의 (3)). $bc^{-1} \in W$, $c \notin Q$이면 $cc_1 - 1 \in Q$인 $c_1 \in B$가 있고
$$
\begin{aligned}
bc^{-1} - bc_1 &= bc^{-1}(1 - cc_1) \\
&\in \mathfrak{m}_W
\end{aligned}
$$
이다. 곧 $W/\mathfrak{m}_W$의 모든 원소는 $B$의 원소의 잉여류이다. $b_1, \dots, b_p$가 $O$-가군 $B$를 생성하므로 그 잉여류가 $k_0$ 위의 벡터공간 $W/\mathfrak{m}_W$를 생성한다. 따라서 $W/\mathfrak{m}_W$는 $k_0$의 유한 확대이다.
:::

:::remark[분기 지수]
(3)의 $e$를 $W$의 $O$ 위의 **분기 지수**(ramification index)라 부릅니다. $L$과 $Q$에 따라 정해지는 자연수이고, $s$를 $v(s) = 1$인 다른 원소로 바꾸어도 (3)에 의해 같습니다.
:::

## 예시와 반례

:::example[$\mathbb{C}(s)$에 $\sqrt{s}$를 붙이면 $e = 2$]
$M = \mathbb{C}(s)$가 $\mathbb{C}$ 위의 $s$의 유리함수체이고 $v = \operatorname{ord}_0$([[order-at-an-irreducible-polynomial|기약 다항식에서의 차수]])이며 $L = M(\eta)$, $\eta^2 = s$라 합시다. $x = a + b\eta$($a, b \in M$)가 정수적이면 켤레 $a - b\eta$도 정수적이므로 $2a$와 $a^2 - sb^2$이 $O$에 있고, 따라서 $a \in O$, $sb^2 \in O$입니다. $b \ne 0$이면 $1 + 2v(b) \ge 0$에서 $v(b) \ge 0$입니다. 그래서 $B = O + O\eta$입니다. $a + b\eta$를 $a + sO$로 보내는 함수 $B \to O/sO$는 핵이 $\eta B$인 전사 환 준동형이고 $O/sO$는 체이므로, $\eta B$는 극대 아이디얼입니다. $Q$가 $\mathfrak{m}$ 위에 있으면 $\eta^2 = s \in Q$에서 $\eta \in Q$, $Q = \eta B$입니다. $\mathfrak{m}_W = \eta W$이므로 $w(\eta) = 1$이고 $e = w(s) = 2$입니다.
:::

:::example[늘인 환이 둘인 경우: $\eta^2 = 1 + s$]
같은 $M$과 $v$에서 $L = M(\eta)$, $\eta^2 = 1 + s$라 합시다. $(\eta - 1)(\eta + 1) = s$입니다. $Q$가 $\mathfrak{m}$ 위에 있으면 $s \in Q$이므로 $\eta - 1$과 $\eta + 1$ 가운데 하나가 $Q$에 있습니다. 둘의 차가 가역원 $2$이므로 둘이 함께 $Q$에 있지는 않습니다. $a + b\eta$를 $a - b\eta$로 보내는 $L$의 자기동형은 $O$를 고정하므로 $B$를 $B$로 보내고, $\eta - 1 \in Q$인 $Q$를 $\eta + 1$을 원소로 갖는 소 아이디얼로 보냅니다. 그러므로 $\mathfrak{m}$ 위의 소 아이디얼이 적어도 둘 있고, 늘인 환 $W$도 둘 이상입니다. $\eta - 1 \in Q$인 쪽에서 $\eta + 1$은 $W$의 가역원이고 $w(\eta - 1) = w(s) = e$입니다.
:::

:::counterexample[정수적 폐포 대신 작은 환 $O + Os\eta$를 쓰면]
첫 예에서 $C = O + Os\eta$는 $B$의 부분환입니다. $(s\eta)^2 = s^3 \in O$이기 때문입니다. $L$의 원소는 역시 $C$의 두 원소의 몫입니다. $P = sO + Os\eta$는 $C/P \cong O/sO$인 $C$의 극대 아이디얼입니다. 그런데 $C$에서 $P$ 밖의 원소로 나누기를 허락한 환 $C_1$은 이산 값매김환이 아닙니다. 이산 값매김환이면 정수적으로 닫혀 있어서 $\eta^2 = s$인 $\eta$를 원소로 가져야 합니다. $\eta = xy^{-1}$, $x \in C$, $y = a + bs\eta \in C$, $y \notin P$라 하면 $v(a) = 0$이고 $\eta y = bs^2 + a\eta \in C$이므로 $a \in sO$가 되어 모순입니다. 정수적으로 닫혀 있다는 조건이 (2)에서 하는 일을 보여 줍니다.
:::

## 확인 질문

:::check[$L = M$이면 $B$, $W$, $e$는 무엇인가?]
$O$가 정수적으로 닫혀 있으므로 $B = O$이고, $\mathfrak{m}$ 위의 소 아이디얼은 $\mathfrak{m}$ 자신입니다. $\mathfrak{m}$ 밖의 원소는 $O$의 가역원이므로 $W = O$이고 $w = v$, $e = 1$입니다.
:::

:::check[표수가 $0$이라는 가정은 증명의 어디에 쓰였는가?]
2단계에 쓰였습니다. 고정체가 $M$인 유한 확대 $E$가 있다는 것과 원시원 $\theta_0$이 있다는 것이 그것입니다. 여기서 서로 다른 켤레가 $n$개 나왔고, 그래서 행렬 $V$가 가역이고 $\Delta \ne 0$이었습니다.
:::
