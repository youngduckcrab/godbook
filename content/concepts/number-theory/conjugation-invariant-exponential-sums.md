---
title: 갈루아 군과 함께 움직이는 계수의 지수합
title_en: Exponential Sums with Galois-Equivariant Coefficients
aliases: [갈루아 군으로 서로 옮겨지는 지수함수의 값의 합, Galois-equivariant exponential sum]
kind: lemma
field: number-theory
msc: ["11J81"]
level: undergrad
summary: 대수적 수의 공집합이 아닌 유한집합이 갈루아 군으로 자신에게 옮겨지고, 0 이 아닌 계수도 그와 함께 옮겨지면, 그 계수로 만든 지수함수의 값의 합은 0 이 아니다. 에르미트 합으로 만든 정수의 아래쪽 어림과 지수함수의 어림을 같은 소수에서 맞세워 증명한다.
requires: [galois-field-for-algebraic-numbers, conjugate-product-of-exponential-sums, integer-from-hermite-sums, denominators-of-algebraic-numbers, algebraic-integer, hermite-sum, exponential-estimate-for-hermite-sums, primes-beating-exponentials, complex-exponential-function, exponential-function, complex-field, modulus-of-complex-number, complex-finite-sum, maximum-of-finite-set, sum-over-a-finite-set-in-an-abelian-group, transcendence-of-pi]
proof: full
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "3절 Lindemann-Weierstrass Theorem, Theorem 3.1 의 증명 (p.12–14)"
    checked: original
    note: "출처는 정수 계수의 관계 (3.4)를 가정하고, 적분 I_{p,j} 로 S_j(p) 를 나타내어 큰 소수 p 에서 S(p) 가 0 으로 간다는 것과 0 이 아닌 정수라는 것을 맞세운다. 이 항목은 적분 대신 에르미트 합과 지수함수의 어림을 쓰고, 계수를 갈루아 군과 함께 움직이는 대수적 수로 넓힌다."
  - ref: afp-transcendental-numbers
    loc: "Hermite_Lindemann_aux1 (Hermite_Lindemann.thy:40–58 (설명), 60–1057)"
    checked: original
    note: "형식 증명은 기약인 정수 계수 다항식마다 근 전체에 같은 정수 계수를 주는 합이 0 이 아님을 보인다. 그 합의 계수는 이 항목의 뜻에서 갈루아 군과 함께 움직인다."
  - ref: mathlib4-transcendental-numbers
    loc: "NumberTheory_Transcendental_Lindemann_Basic.lean:47–69 (파일의 설명 글)"
    checked: original
    note: "출처의 개요는 정수 계수 다항식의 근 전체에 걸친 exp 의 합을 정수 계수로 더한 관계에서 시작하여, 큰 소수 q 에서 그 관계가 주는 정수가 q 로 나누어떨어지지 않으면서 절댓값이 1 보다 작다는 것으로 모순을 얻는다. 근에 걸친 합이 정수라는 것은 대칭다항식의 기본정리로 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$F = \iota(\mathbb{Q})$, $E$, $G = \operatorname{Aut}(E/F)$는 [[galois-field-for-algebraic-numbers|유한 개의 대수적 수를 품는 분해체]]의 (2)–(5)의 것이고, "$G$와 함께 움직인다"는 [[conjugate-product-of-exponential-sums|지수함수의 값의 합의 켤레들의 곱]]의 것이다. $\iota$는 [[complex-field|복소수체]], $\exp$는 [[complex-exponential-function|복소 지수함수]], 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

$T$가 $E$의 공집합이 아닌 유한 부분집합이고, $b : T \to E$가 $G$와 함께 움직이며 그 값이 모두 $0$이 아니면
$$
\sum_{x \in T} b(x) \exp(x) \ne 0
$$
이다.
:::

:::english
$F = \iota(\mathbb{Q})$, $E$ and $G = \operatorname{Aut}(E/F)$ are those of (2)–(5) of the splitting field containing finitely many algebraic numbers, and "moves with $G$" is that of the product of the conjugates of an exponential sum. $\iota$ is that of the field of complex numbers, $\exp$ is the complex exponential function, and sums over finite sets are as usual.

If $T$ is a nonempty finite subset of $E$, and $b : T \to E$ moves with $G$ and has only nonzero values, then
$$
\sum_{x \in T} b(x) \exp(x) \ne 0 .
$$
:::

## 직관

합이 $0$이라고 가정하고 모순을 찾습니다. 다항식 $f$의 에르미트 합 $\mathsf{H}(f; x)$는 $\exp(x)\,\mathsf{H}(f; 0)$과 가깝습니다. 그래서 $\sum b(x)\exp(x) = 0$이면 $\sum b(x)\,\mathsf{H}(f; x)$는 오차들의 합이 되고, 그 크기는 $C K^p$ 이하입니다. 소수 $p$가 크면 이것은 $(p - 1)!$보다 작습니다.

한편 점마다 다항식 $f_x$를 따로 두어 얻은 $N$개의 결합 $J_x$를 모두 곱하면, 그 절댓값은 $((p - 1)!)^N$ 이상입니다. 인수가 모두 $(p - 1)!$보다 작은데 곱은 $((p - 1)!)^N$ 이상일 수 없습니다.

계수와 지수가 함께 움직인다는 가정은 아래쪽 어림에만 쓰입니다. 이 가정 덕분에 $J_x$들의 곱이 정수의 $((p - 1)!)^N$배가 됩니다. 위쪽 어림은 합이 $0$이라는 것만 쓰고 대칭은 쓰지 않습니다.

## 증명

:::idea
계수를 대수적 정수로 바꾸고, 합이 $0$이라고 가정한다. 에르미트 합의 결합 $J_x$가 위로는 $C K^p$로 어림되고 곱은 아래로 $((p - 1)!)^N$으로 어림되므로, 둘이 어긋나는 소수 $p$를 고른다.
:::

:::hint
$b$에 자연수를 곱해도 가정과 결론이 그대로이다. 모든 $b(x)$를 대수적 정수로 만들 수 있다.
:::

:::hint
$\sum_{y \in T} b(y)\exp(y) = 0$이면 $J_x = \sum_{y \in T} b(y)\bigl(\mathsf{H}(f_x; y) - \exp(y)\,\mathsf{H}(f_x; 0)\bigr)$이다.
:::

:::proof
$E$의 원소는 모두 대수적 수이다(유한 개의 대수적 수를 품는 분해체의 (2)의 (i)). 대수적 정수는 [[algebraic-integer|대수적 정수]]의 것이다. 정수 $q$를 복소수와 다항식의 자리에 쓰면 $\iota(q)$를 뜻한다.

**계수를 대수적 정수로 바꾸기.** [[denominators-of-algebraic-numbers|대수적 수의 분모]]의 (2)의 (ii)에 의해 모든 $x \in T$에서 $l_0 b(x)$가 대수적 정수인 자연수 $l_0$이 있다. $x$에서의 값이 $l_0 b(x)$인 함수는 켤레들의 곱의 (1)의 (iii)에 의해 $G$와 함께 움직이고, 값이 모두 $0$이 아니다. 이 함수로 만든 합은 처음 합의 $l_0$배이므로, 하나가 $0$인 것은 정확히 다른 하나가 $0$일 때이다. 따라서 처음부터 모든 $b(x)$가 대수적 정수라고 해도 된다.

이제
$$
\sum_{y \in T} b(y) \exp(y) = 0
$$
이라고 가정하자.

**소수를 고르기 전에 정하는 수.** $N = |T| \ge 1$이다. 같은 (2)의 (ii)에 의해 모든 $x \in T$에서 $lx$가 대수적 정수인 자연수 $l$이 있다. 하나를 정한다. $T$, $b$, $l$에 대한 [[integer-from-hermite-sums|에르미트 합들의 곱에서 나오는 정수]]의 (3)의 정수를 $B$, $D$라 하자. 이 둘은 $p$에 상관없이 정해진다. $M$은 유한집합 $\{1\} \cup \{|x| : x \in T\}$의 최댓값([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1))이고
$$
\begin{aligned}
C &= \sum_{y \in T} |b(y)| \exp(|y|), \\
K &= (2lM)^N
\end{aligned}
$$
이다. 여기서 $\exp(|y|)$는 실수의 [[exponential-function|지수함수]]의 값이다. $M \ge 1$이고 $C$와 $K$는 $0$ 이상인 실수이다. [[primes-beating-exponentials|거듭제곱보다 큰 계승을 갖는 소수]]의 (3)에 의해
$$
\begin{aligned}
l\,|B|\,|D| &< p, \\
C K^p &< (p - 1)!
\end{aligned}
$$
인 소수 $p$가 있다. 하나를 정한다. $x \in T$마다 $f_x$와 $J_x$를 에르미트 합들의 곱에서 나오는 정수의 진술에 적힌 것이라 하자.

**위쪽 어림.** $x \in T$라 하자. $\sum_{y \in T} b(y)\exp(y) = 0$에 $\mathsf{H}(f_x; 0)$을 곱한 것을 $J_x$에서 빼면
$$
\begin{aligned}
J_x = \sum_{y \in T} b(y)\bigl(&\mathsf{H}(f_x; y) \\
&- \exp(y)\,\mathsf{H}(f_x; 0)\bigr)
\end{aligned}
$$
이다. 이때 $\mathsf{H}$는 [[hermite-sum|에르미트 합]]이다. $f_x$는 $z \in T$에 대한 $lX - lz$ 꼴의 일차식의 거듭제곱의 곱이고, 지수의 합은 $(p - 1) + (N - 1)p = Np - 1 \le Np$이다. $T$의 모든 원소의 절댓값이 $M$ 이하이므로, [[exponential-estimate-for-hermite-sums|에르미트 합과 지수함수의 어림]]의 (3)을 $s = N$에 쓰면 모든 $y \in T$에서
$$
\begin{aligned}
&\bigl|\exp(y)\,\mathsf{H}(f_x; 0) - \mathsf{H}(f_x; y)\bigr| \\
&\quad \le \exp(|y|)\,K^p
\end{aligned}
$$
이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (3)과 [[complex-finite-sum|복소수의 유한 합]]의 (7)에 의해
$$
|J_x| \le C K^p < (p - 1)!
$$
이다.

**모순.** $0 \le |J_x| < (p - 1)!$인 수를 $N$개 곱하고 $N \ge 1$이므로
$$
\prod_{x \in T} |J_x| < ((p - 1)!)^N
$$
이다. 그런데 $l\,|B|\,|D| < p$이므로 에르미트 합들의 곱에서 나오는 정수의 (4)에 의해 $\prod_{x \in T} |J_x| \ge ((p - 1)!)^N$이다. 이것은 모순이다.
:::

## 예시와 반례

:::example[exp(√2) + exp(−√2) 는 유리수가 아니다]
$E = F(\sqrt{2})$, $T = \{\sqrt{2}, -\sqrt{2}, 0\}$으로 둡니다. $q$가 $0$이 아닌 유리수이면 $b(\sqrt{2}) = b(-\sqrt{2}) = 1$, $b(0) = -q$는 $G$와 함께 움직입니다. 항등사상이 아닌 자기동형은 $\pm\sqrt{2}$를 맞바꾸고 $0$과 유리수는 그대로 두기 때문입니다. 따라서 $\exp(\sqrt{2}) + \exp(-\sqrt{2}) \ne q$입니다. $q = 0$일 때는 $T = \{\sqrt{2}, -\sqrt{2}\}$에 쓰면 됩니다. 이 합은 $4.356\cdots$인 실수이고, 어떤 유리수와도 같지 않으므로 무리수입니다.
:::

:::counterexample[초월수인 지수를 허락하면 합이 0 이 되는 예]
$T = \{i\pi, 0\}$이고 두 계수가 모두 $1$이면 합은 $\exp(i\pi) + \exp(0) = -1 + 1 = 0$입니다. $i\pi$는 초월수이므로([[transcendence-of-pi|π 는 초월수이다]]의 (1)) 대수적 수만으로 이루어진 $E$의 원소가 아닙니다. 증명에서는 $lx$가 대수적 정수인 $l$을 고르는 곳부터 막힙니다.
:::

## 확인 질문

:::check[$T$가 원소 하나 $x$만 가지면 이 보조정리는 무엇을 말하는가?]
$b(x) \exp(x) \ne 0$이라는 것입니다. 이것은 $b(x) \ne 0$이고 지수함수가 $0$을 값으로 갖지 않는다는 것에서 바로 나옵니다. 증명은 이 경우에도 그대로 통합니다. $N = 1$이고 $f_x = (lX - lx)^{p-1}$이며 $|J_x|$ 하나가 $(p - 1)!$보다 작으면서 $(p - 1)!$ 이상이 됩니다.
:::

:::check[소수 $p$를 고르는 두 조건 가운데 $l\,|B|\,|D| < p$는 어디에 쓰이는가?]
곱 $\prod |J_x|$의 아래쪽 어림에 쓰입니다. $p$가 $l$, $B$, $D$를 나누지 않아야 $\prod J_x$가 $0$이 아니라는 것을 알 수 있습니다. 다른 조건 $C K^p < (p - 1)!$만으로는 모든 $J_x$가 작다는 것만 알 수 있고, 곱이 $0$일 가능성이 남습니다.
:::
