---
title: 매장의 값이 유계인 대수적 정수
title_en: Algebraic Integers with Bounded Conjugates
aliases: [Kronecker's theorem on roots of unity, 크로네커의 정리, bounded conjugates, finiteness of algebraic integers of bounded size, house of an algebraic integer]
kind: theorem
field: number-theory
msc: ["11R04", "11R27", "11C08"]
level: undergrad
summary: "한 수체의 정수환에서 매장의 값의 절댓값이 모두 정해진 수 이하인 원소는 유한 개뿐이다. 따라서 0 이 아니고 매장의 값의 절댓값이 모두 1 이하인 대수적 정수는 1 의 거듭제곱근이다."
requires: [number-field, embeddings-of-a-number-field, ring-of-integers-of-a-number-field, signature-of-a-number-field, modulus-of-complex-number, finite-set, kronecker-theorem, complex-triangle-inequality, floor-function, number-of-functions, image-of-finite-set, product-over-a-finite-set-in-a-commutative-ring, norm-and-trace-in-a-number-field, splitting-fields-in-complex-numbers, subset-of-finite-set, pigeonhole-principle, algebraic-integer]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "17장 Structure of the Group of Units in a Number Ring, Lemma 101 과 증명 p.105, Proposition 100 과 증명 pp.104–105"
    checked: original
    note: "Lemma 101 은 (1)이다. 증명은 최소다항식의 계수를 기본대칭식으로 어림하여 (2C)^n 이하임을 쓰고, 그런 정수 계수 다항식이 유한 개라는 것으로 끝낸다. 이 항목은 최소다항식 대신 매장의 값을 모두 근으로 갖는 차수 n 인 다항식을 쓰고, 계수의 어림 (1 + B)^n 을 귀납으로 얻는다. Proposition 100 은 수체의 정수환 안의 1 의 거듭제곱근이 유한 개라는 것을 Lemma 101 에서 끌어낸다. (3)에 해당한다."
  - ref: chen-napkin
    loc: "Algebraic integers 장, Problem [Kronecker's theorem] alg-NT/numfield.tex:319–329, 그다음 Problem :331–335"
    checked: original
    note: "앞의 Problem 은 켤레의 절댓값이 모두 1 인 대수적 정수가 1 의 거듭제곱근임을 묻는다. (2)에서 (다)이면 (가)라는 것이다. 힌트는 α 의 거듭제곱의 다항식들에 비둘기집 원리를 쓰는 것이고, 이 항목은 (1)의 유한집합에 거듭제곱을 넣어 비둘기집 원리를 쓴다. 다음 Problem 은 절댓값이 1 이면서 1 의 거듭제곱근이 아닌 대수적 정수가 있는지 묻는다. '매장의 값 하나만 보아서는 알 수 없다'가 매장을 모두 보아야 한다는 점에서 이어진다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Units/Basic.lean:152–160, mem_torsion; :162–169, 꼬임 부분군이 유한하다는 instance"
    checked: original
    note: "mem_torsion 은 정수환의 가역원이 1 의 거듭제곱근인 것이 정확히 모든 절댓값에서 값이 1 일 때라는 것으로 (2)의 (가)와 (다)의 동치이다. 두 증명은 다른 파일의 정리 Embeddings.pow_eq_one_of_norm_eq_one 과 Embeddings.finite_of_norm_le 를 쓴다. 이름으로 보아 (2)와 (1)에 해당하며, 그 파일은 받아 보지 않았다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수는 [[number-field|수체]]의 것이고, $\operatorname{Emb}(K)$와 매장의 값은 [[embeddings-of-a-number-field|수체의 매장]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 유형에 맞춘 매장의 열은 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]]의 것이다. $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이고, 유한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이다. 복소수 $z$가 **1의 거듭제곱근**이라는 것은 $z^m = 1$인 자연수 $m$이 있다는 뜻이다.

$K$는 차수가 $n$인 수체이다.

1. (유한성) $B$가 $0$ 이상인 실수이면
   $$
   \begin{aligned}
   \{\alpha \in \mathcal{O}_K : \ &\text{모든 } \sigma \text{에서} \\
   &|\sigma(\alpha)| \le B\}
   \end{aligned}
   $$
   는 유한집합이다. 여기서 $\sigma$는 $\operatorname{Emb}(K)$의 원소이다.
2. (1의 거듭제곱근의 판정) $\alpha \in \mathcal{O}_K$에 대하여 다음 세 조건은 서로 동치이다.
   - (가) $\alpha$는 $1$의 거듭제곱근이다.
   - (나) $\alpha \ne 0$이고 모든 $\sigma \in \operatorname{Emb}(K)$에서 $|\sigma(\alpha)| \le 1$이다.
   - (다) 모든 $\sigma \in \operatorname{Emb}(K)$에서 $|\sigma(\alpha)| = 1$이다.
3. ($1$의 거듭제곱근은 유한 개뿐이다) $K$에 속하는 $1$의 거듭제곱근은 모두 $\mathcal{O}_K$에 속하고, 그 전체의 집합은 유한집합이다.
4. (유형에 맞춘 매장의 열로 충분하다) $\sigma_1, \dots, \sigma_{r+s}$가 유형에 맞춘 매장의 열이면, (1)과 (2)에서 "모든 $\sigma \in \operatorname{Emb}(K)$에서"를 "$1 \le i \le r + s$인 모든 $i$에서 $\sigma = \sigma_i$에 대하여"로 바꾸어도 같은 조건이다.
:::

:::english
Number fields, $\operatorname{Emb}(K)$, the ring of integers $\mathcal{O}_K$ and sequences of embeddings adapted to the signature are as in the corresponding entries; $|z|$ is the modulus of a complex number. A complex number $z$ is a **root of unity** if $z^m = 1$ for some natural number $m$.

$K$ is a number field of degree $n$.

1. (Finiteness) If $B \ge 0$ is a real number, then the set
   $$
   \begin{aligned}
   \{\alpha \in \mathcal{O}_K : {}&|\sigma(\alpha)| \le B \\
   &\text{for all } \sigma \in \operatorname{Emb}(K)\}
   \end{aligned}
   $$
   is finite.
2. (Criterion for roots of unity) For $\alpha \in \mathcal{O}_K$ the following are equivalent.
   - (a) $\alpha$ is a root of unity.
   - (b) $\alpha \ne 0$ and $|\sigma(\alpha)| \le 1$ for all $\sigma \in \operatorname{Emb}(K)$.
   - (c) $|\sigma(\alpha)| = 1$ for all $\sigma \in \operatorname{Emb}(K)$.
3. (There are only finitely many roots of unity) Every root of unity in $K$ lies in $\mathcal{O}_K$, and the set of all of them is finite.
4. (A sequence adapted to the signature suffices) If $\sigma_1, \dots, \sigma_{r+s}$ is a sequence of embeddings adapted to the signature, then the conditions in (1) and (2) are unchanged when "for all $\sigma \in \operatorname{Emb}(K)$" is replaced by "for $\sigma = \sigma_i$ for all $1 \le i \le r + s$".
:::

## 직관

정수 가운데 절댓값이 $B$ 이하인 것은 유한 개입니다. 수체의 정수환에서는 그렇지 않을 수 있습니다. 실이차 수체의 $\sqrt{2} - 1$을 거듭제곱하면 $0$에 한없이 가까운 정수환의 원소가 무한히 많이 나옵니다. 그러나 다른 매장의 값 $-\sqrt{2} - 1$의 거듭제곱은 절댓값이 한없이 커집니다. 매장의 값을 한꺼번에 모두 묶어 두면 그런 일이 없습니다.

까닭은 다항식에 있습니다. 매장의 값을 모두 근으로 갖는 다항식의 계수는 정수입니다. 근이 모두 작으면 계수도 작고, 작은 정수는 유한 개뿐이므로 그런 다항식도 유한 개입니다. 다항식 하나의 근은 유한 개이므로 원소도 유한 개입니다.

(2)는 여기서 바로 나옵니다. 매장의 값의 절댓값이 모두 $1$ 이하이면 거듭제곱도 모두 그렇습니다. 거듭제곱 $\alpha, \alpha^2, \alpha^3, \dots$이 유한집합 안에서 맴돌므로 같은 것이 두 번 나오고, $\alpha$는 $1$의 거듭제곱근이 됩니다. 이것을 크로네커의 정리라고도 부릅니다. 이 사이트에서 기약 다항식의 근을 만드는 [[kronecker-theorem|크로네커 정리]]와는 다른 정리입니다.

## 증명

:::idea
$P_\alpha = \prod_{\sigma} (X - \sigma(\alpha))$의 계수는 정수이고 절댓값이 $(1 + B)^n$ 이하이다. 그런 다항식은 유한 개이므로 모두 곱한 다항식 하나의 근 가운데 $\alpha$가 있다. (2)는 거듭제곱에 비둘기집 원리를 쓴다.
:::

:::hint
일차식을 하나씩 곱할 때 계수의 절댓값의 합이 얼마나 커지는지 본다. $X - c$를 곱하면 많아야 $1 + |c|$배이다.
:::

:::proof
**(계수의 어림)** $m \ge 0$이 정수이고 복소수 $c_1, \dots, c_m$이 모두 $|c_j| \le B$이면, $f = (X - c_1) \cdots (X - c_m)$의 계수의 절댓값의 합 $\ell(f) = \sum_{k=0}^{m} |\operatorname{coef}_k(f)|$는 $(1 + B)^m$ 이하이다. $m$에 대한 귀납으로 보인다. $m = 0$이면 $f = 1$이고 $\ell(f) = 1$이다. $h = (X - c)f$이면 $\operatorname{coef}_k(h) = \operatorname{coef}_{k-1}(f) - c\,\operatorname{coef}_k(f)$이다($k = 0$이면 첫 항은 없다). [[complex-triangle-inequality|복소수의 삼각부등식]]에 의해 $\ell(h) \le \ell(f) + |c|\,\ell(f) \le (1 + B)\,\ell(f)$이다. 특히 $f$의 각 계수의 절댓값은 $(1 + B)^m$ 이하이다.

**(1)** 문제의 집합을 $S_B$라 하고 $N = \lfloor (1 + B)^n \rfloor$([[floor-function|바닥 함수]])으로 두자. 절댓값이 $N$ 이하인 정수는 유한 개이므로 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 그런 정수의 길이 $n$인 열 $(u_0, \dots, u_{n-1})$은 유한 개이다. 따라서 차수가 $n$인 모닉 다항식 $u = X^n + u_{n-1}X^{n-1} + \cdots + u_0$으로서 모든 $|u_k| \le N$인 것 전체의 집합 $U$는 [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이고, $X^n \in U$이다. 환 $\mathbb{C}[X]$의 원소
$$
Q = \prod_{u \in U} u^{\iota}
$$
를 두자([[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]). $\mathbb{C}[X]$는 정역이므로 그 항목의 (8)에 의해 $Q \ne 0$이다.

$\alpha \in S_B$이면 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 (5)의 (i)과 (6)의 (ii)에 의해 $P_\alpha = \prod_{\sigma \in \operatorname{Emb}(K)} (X - \sigma(\alpha))$는 차수가 $n$인 모닉 다항식 $u \in \mathbb{Z}[X]$에 대하여 $P_\alpha = u^{\iota}$이다. 계수의 어림에 의해 $|u_k| \le (1 + B)^n$이고, $|u_k|$는 정수이므로 $|u_k| \le N$이다. 곧 $u \in U$이다. $i_K(\alpha) = \alpha$이므로 $u^{\iota}(\alpha) = 0$이고, 유한집합 위의 곱의 (9)에 의해 $u^{\iota}$는 $Q$를 나누므로 $Q(\alpha) = 0$이다. 그러므로 $S_B$는 $Q$의 $\mathbb{C}$ 안의 근 전체의 집합에 포함된다. $Q$는 $X^n$으로 나누어떨어지므로 차수가 $1$ 이상이고, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (3)의 (i)에 의해 그 근은 유한 개이다. [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $S_B$는 유한집합이다.

**(2)** (가)이면 (다)이다: $\alpha^m = 1$이면 $\sigma(\alpha)^m = \sigma(\alpha^m) = 1$이고 $|\sigma(\alpha)|^m = 1$이다. $0$ 이상인 실수로서 $m$제곱이 $1$인 것은 $1$뿐이다.

(다)이면 (나)이다: $\alpha = 0$이면 $|\sigma(\alpha)| = 0$이므로 $\alpha \ne 0$이다.

(나)이면 (가)이다: (1)의 집합 $S_1$은 유한집합이다. 그 원소의 개수를 $N_1$이라 하자. $k \ge 1$이면 $\alpha^k \in \mathcal{O}_K$이고 $|\sigma(\alpha^k)| = |\sigma(\alpha)|^k \le 1$이므로 $\alpha^k \in S_1$이다. $k$에 $\alpha^k$을 대응시키는 함수 $\{1, \dots, N_1 + 1\} \to S_1$은 [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 단사가 아니므로 $1 \le i < j \le N_1 + 1$이고 $\alpha^i = \alpha^j$인 $i$, $j$가 있다. $\alpha \ne 0$이므로 $\alpha^{j-i} = 1$이다.

**(3)** $z \in K$이고 $z^m = 1$이면 [[algebraic-integer|대수적 정수]]의 (5)의 (ii)에 의해 $z$는 대수적 정수이므로 $z \in \mathcal{O}_K$이고, (2)에 의해 $z \in S_1$이다. (1)과 유한집합의 부분집합의 1을 쓴다.

**(4)** $\operatorname{Emb}(K)$의 원소는 어떤 $\sigma_i$이거나 $\overline{\sigma_i}$이고, 복소수의 절댓값의 (2)에 의해 $|\overline{\sigma_i}(\alpha)| = |\sigma_i(\alpha)|$이다.
:::

## 예시와 반례

:::example[가우스 정수]
$K = \iota(\mathbb{Q})(i)$의 두 매장의 값은 $\alpha$와 $\overline{\alpha}$이고 절댓값이 같습니다. $\mathcal{O}_K$에서 절댓값이 $1$ 이하인 원소는 $0$, $1$, $-1$, $i$, $-i$의 다섯이고, $0$을 뺀 넷이 $K$에 속하는 $1$의 거듭제곱근 전부입니다. $B = 2$이면 $x^2 + y^2 \le 4$인 정수의 쌍 $(x, y)$를 세어 $13$개입니다.
:::

:::example[실이차 수체에서 B = 2 일 때]
$K = \iota(\mathbb{Q})(\sqrt{2})$의 정수환의 원소 $x + y\sqrt{2}$($x, y \in \mathbb{Z}$)에서 $|x + y\sqrt{2}| \le 2$이고 $|x - y\sqrt{2}| \le 2$인 것을 찾읍시다. 두 값의 합과 차에서 $|x| \le 2$이고 $|y| \le \sqrt{2}$, 곧 $|y| \le 1$입니다. $y = 0$이면 $x$는 다섯 가지이고, $y = \pm 1$이면 $|x| + \sqrt{2} \le 2$이므로 $x = 0$입니다. 모두 $7$개입니다. 이 정수환에는 절댓값이 $2$ 이하인 원소가 무한히 많지만, 매장의 값을 둘 다 묶으면 유한 개입니다.
:::

:::counterexample[대수적 정수가 아니면 절댓값이 모두 1 이어도 1 의 거듭제곱근이 아닐 수 있다]
$K = \iota(\mathbb{Q})(i)$에서 $\alpha = \frac{3 + 4i}{5}$를 봅시다. $3^2 + 4^2 = 5^2$이므로 $|\alpha| = 1$이고 다른 매장의 값 $\overline{\alpha}$의 절댓값도 $1$입니다. 그러나 $\operatorname{Tr}_K(\alpha) = \frac{6}{5}$이 정수가 아니므로 $\alpha$는 대수적 정수가 아니고, (3)에 의해 $1$의 거듭제곱근도 아닙니다. 거듭제곱 $\alpha, \alpha^2, \dots$은 모두 다르므로, (1)에서 $\mathcal{O}_K$를 $K$로 바꾸면 $B = 1$에서 이미 무한집합이 됩니다.
:::

:::counterexample[매장의 값 하나만 보아서는 알 수 없다]
$K = \iota(\mathbb{Q})(\sqrt{2})$의 $\alpha = \sqrt{2} - 1$은 $0$이 아닌 대수적 정수이고 $|\alpha| < 1$이지만, 다른 매장의 값 $-\sqrt{2} - 1$은 절댓값이 $1$보다 큽니다. $\alpha$는 $1$의 거듭제곱근이 아닙니다. 거듭제곱 $\alpha^k$은 모두 정수환의 원소이고 서로 다르며 절댓값이 $1$보다 작습니다. (2)의 "모든 $\sigma$에서"를 "$i_K$에서"로 바꾸면 거짓입니다.
:::

## 확인 질문

:::check[차수가 1 인 수체에서 (1)과 (2)는 무엇을 말할까요?]
$K = \iota(\mathbb{Q})$이면 매장은 하나이고 $\mathcal{O}_K = \iota(\mathbb{Z})$입니다. (1)은 절댓값이 $B$ 이하인 정수가 유한 개라는 것이고, (2)는 절댓값이 $1$ 이하인 $0$이 아닌 정수가 $1$과 $-1$이라는 것입니다. 둘 다 $1$의 거듭제곱근입니다.
:::

:::check[0 이 아닌 대수적 정수의 매장의 값의 절댓값이 모두 1 보다 작을 수 있을까요?]
없습니다. (2)에 의해 절댓값이 모두 $1$ 이하이면 $1$의 거듭제곱근이고, 그러면 절댓값이 모두 $1$입니다. 노름으로도 볼 수 있습니다. $0$이 아닌 정수환의 원소의 노름은 $0$이 아닌 정수이므로 절댓값이 $1$ 이상인데, 매장의 값의 절댓값이 모두 $1$보다 작으면 곱도 $1$보다 작습니다.
:::

:::check[두 수체에 같은 B 를 쓰면 유한집합의 크기도 같을까요?]
그렇지 않습니다. $B = 1$일 때 $\iota(\mathbb{Q})$에서는 $0$, $1$, $-1$의 세 개이고 $\iota(\mathbb{Q})(i)$에서는 다섯 개입니다. (1)은 수체를 하나 정해 놓고 말하는 정리입니다. 모든 수체를 한꺼번에 보면 $1$의 거듭제곱근만으로도 무한히 많습니다.
:::
