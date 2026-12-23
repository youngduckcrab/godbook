---
title: 매장의 값이 하나만 큰 가역원
title_en: Units with One Large Conjugate
aliases: [한 매장에서만 큰 가역원, 디리클레의 가역원 만들기, units with one large conjugate, existence of units]
kind: theorem
field: number-theory
msc: ["11R27", "11H06"]
level: undergrad
summary: "수체의 유형에 맞춘 매장의 열에서 하나를 정하면, 나머지 매장의 값의 절댓값이 모두 1 보다 작은 가역원이 있다. 매장의 값을 하나만 빼고 모두 줄이면서 노름은 정한 수를 넘지 않는 원소의 열을 만들고, 같은 주 아이디얼을 생성하는 두 항을 비둘기집 원리로 찾아 나눈다."
requires: [number-field, embeddings-of-a-number-field, ring-of-integers-of-a-number-field, norm-and-trace-in-a-number-field, units-of-a-number-field, signature-of-a-number-field, norm-of-an-ideal, small-elements-in-ideals, logarithmic-embedding, natural-logarithm, modulus-of-complex-number, square-root-exists, archimedean-property, pigeonhole-principle]
proof: full
sources:
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Units/DirichletTheorem.lean:199–211, 절의 설명; :217–244, seq_next; :246–253, seq; :259–273, seq_decreasing; :275–286, seq_norm_le; :288–313, exists_unit"
    checked: original
    note: "seq_next 가 (1)이다. 출처는 나머지 자리의 값을 반으로 누르고 빼 둔 자리의 인수를 곱이 맞도록 조정한다. (1)의 증명과 같은 방법이다. 출처는 원소의 무한열을 만들고 이 항목의 (2)는 길이가 유한한 열이 길이마다 있다고 진술한다. exists_unit 이 (3)이고, 노름이 정한 수 이하인 아이디얼이 유한 개라는 것에서 두 번호를 얻는 것도 같다. 결론은 나머지 자리마다 값의 로그가 음수라는 꼴로 적는다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "17장 Structure of the Group of Units in a Number Ring, Lemma 103 p.110 과 증명 pp.112–115"
    checked: original
    note: "Lemma 103 은 모두 0 은 아닌 실수 c₁, …, c_r (r 은 출처의 unital rank) 마다, 켤레의 절댓값의 로그에 c_i 를 곱해 더한 값이 0 이 아닌 가역원이 있다는 것이다. (3)처럼 어느 켤레가 1 보다 작은지는 말하지 않는다. 출처의 증명은 일차형식에 관한 민코프스키의 정리로 원소의 무한열을 얻고, 그 주 아이디얼이 모두 다를 수 없다는 것을 쓴다. 이 항목은 아이디얼 안의 노름이 작은 원소의 (2)를 쓴다."
  - ref: stein-algebraic-number-theory
    loc: "8.1절 The Group of Units, Theorem 8.1.2 의 증명 pp.90–93; 8.2.2절 Examples with Various Signatures, pp.95–96"
    checked: original
    note: "출처도 매장의 값을 따로 누른 원소를 찾아 노름이 유계인 주 아이디얼의 생성원으로 나누어 가역원을 얻는다. 다만 결론을 이 항목의 (3)처럼 적지 않고, 초평면 H 의 직교 여공간에 들지 않는 벡터가 정하는 일차형식마다 값이 0 이 아닌 가역원이 있다는 꼴로 쓴다. 95–96쪽은 유형이 (3, 0)인 다른 삼차체에서 두 가역원의 로그를 계산하고, 첫째 가역원은 좌표 하나만 양수이다. '유형이 (3, 0)인 수체의 세 가역원'과 같은 종류의 보기이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수는 [[number-field|수체]]의 것이고, 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], $\operatorname{Nm}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], 가역원군 $\mathcal{O}_K^{\times}$는 [[units-of-a-number-field|수체의 정수환의 가역원]], 매장의 유형 $(r, s)$와 유형에 맞춘 매장의 열은 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]], 상수 $\mathsf{B}_K$는 [[small-elements-in-ideals|아이디얼 안의 노름이 작은 원소]], 로그 매장 $\operatorname{Lg}_K$는 [[logarithmic-embedding|가역원의 로그 매장]]의 것이다. $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

**설정.** $K$는 매장의 유형이 $(r, s)$인 수체이고, $\sigma_1, \dots, \sigma_{r+s}$는 유형에 맞춘 $K$의 매장의 열이며, $k \in \{1, \dots, r + s\}$이다. 이 열과 $k$는 정해 둔다. 아래에서 "$i \ne k$인 모든 $i$"는 $\{1, \dots, r + s\}$의 원소 가운데 $k$가 아닌 것 전부를 뜻한다. $r + s = 1$이면 그런 $i$는 없다.

다음이 성립한다.

1. (한 걸음) $a \in \mathcal{O}_K$이고 $a \ne 0$이면, $b \in \mathcal{O}_K$이고 $b \ne 0$이며 $|\operatorname{Nm}_K(b)| \le \mathsf{B}_K$이고 $i \ne k$인 모든 $i$에서
   $$
   |\sigma_i(b)| \le \tfrac{1}{2}\,|\sigma_i(a)|
   $$
   인 $b$가 있다.
2. (길이마다 열이 있다) $m$이 자연수이면, $\mathcal{O}_K$의 $0$이 아닌 원소의 길이 $m$인 열 $a_1, \dots, a_m$으로서 다음을 만족하는 것이 있다. 모든 $j$에서 $|\operatorname{Nm}_K(a_j)| \le \mathsf{B}_K$이고, $1 \le j < l \le m$이면 $i \ne k$인 모든 $i$에서 $|\sigma_i(a_l)| < |\sigma_i(a_j)|$이다.
3. (가역원) $i \ne k$인 모든 $i$에서 $|\sigma_i(u)| < 1$인 $u \in \mathcal{O}_K^{\times}$가 있다.
4. (빼 둔 자리) $r + s \ge 2$이고 $u \in \mathcal{O}_K^{\times}$가 $i \ne k$인 모든 $i$에서 $|\sigma_i(u)| < 1$을 만족하면 $|\sigma_k(u)| > 1$이다. 이때 $\operatorname{Lg}_K(u)$의 $k$번째 좌표는 양수이고 나머지 좌표는 모두 음수이다.
5. ($r + s = 1$일 때) $r + s = 1$이면 (3)의 조건은 비어 있고 모든 $u \in \mathcal{O}_K^{\times}$가 그것을 만족한다. 이때 모든 $u \in \mathcal{O}_K^{\times}$에서 $|\sigma_1(u)| = 1$이다.
:::

:::english
Number fields and their degrees, the ring of integers $\mathcal{O}_K$, the norm $\operatorname{Nm}_K$, the unit group $\mathcal{O}_K^{\times}$, the signature $(r, s)$, sequences of embeddings adapted to the signature, the constant $\mathsf{B}_K$, the logarithmic embedding $\operatorname{Lg}_K$ and the modulus $|z|$ are as in the corresponding entries.

**Setting.** $K$ is a number field of signature $(r, s)$, $\sigma_1, \dots, \sigma_{r+s}$ is a sequence of embeddings of $K$ adapted to the signature, and $k \in \{1, \dots, r + s\}$. The sequence and $k$ are fixed. Below, "every $i \ne k$" means every element of $\{1, \dots, r + s\}$ other than $k$. If $r + s = 1$, there is no such $i$.

The following hold.

1. (One step) If $a \in \mathcal{O}_K$ and $a \ne 0$, there is $b \in \mathcal{O}_K$ with $b \ne 0$, $|\operatorname{Nm}_K(b)| \le \mathsf{B}_K$, and $|\sigma_i(b)| \le \frac{1}{2}|\sigma_i(a)|$ for every $i \ne k$.
2. (A sequence of every length) For every natural number $m$ there is a sequence $a_1, \dots, a_m$ of nonzero elements of $\mathcal{O}_K$ with the following properties. For every $j$ we have $|\operatorname{Nm}_K(a_j)| \le \mathsf{B}_K$; and if $1 \le j < l \le m$, then $|\sigma_i(a_l)| < |\sigma_i(a_j)|$ for every $i \ne k$.
3. (A unit) There is $u \in \mathcal{O}_K^{\times}$ with $|\sigma_i(u)| < 1$ for every $i \ne k$.
4. (The place left out) Let $r + s \ge 2$, and let $u \in \mathcal{O}_K^{\times}$ satisfy $|\sigma_i(u)| < 1$ for every $i \ne k$. Then $|\sigma_k(u)| > 1$. In this case the $k$th coordinate of $\operatorname{Lg}_K(u)$ is positive and all the other coordinates are negative.
5. (When $r + s = 1$) If $r + s = 1$, the condition in (3) is empty and every $u \in \mathcal{O}_K^{\times}$ satisfies it. In this case $|\sigma_1(u)| = 1$ for every $u \in \mathcal{O}_K^{\times}$.
:::

## 직관

정수환에서 가역원을 찾는 한 가지 방법은 주 아이디얼이 같은 두 원소를 찾아 나누는 것입니다. 같은 아이디얼을 생성하는 두 원소의 비는 가역원이기 때문입니다. 노름이 정한 수를 넘지 않는 아이디얼은 유한 개이므로, 노름이 작은 원소를 충분히 많이 모으면 그런 두 원소가 반드시 나옵니다.

아무렇게나 모으면 비가 $1$이 될 수도 있습니다. 그래서 매장 하나를 빼 두고 나머지 매장의 값을 항마다 반 이하로 줄여 갑니다. 줄인 만큼은 빼 둔 매장의 값이 떠맡습니다. 민코프스키 정리로 얻은 원소는 노름이 정한 수를 넘지 않으면서 매장의 값을 우리가 정한 비율로 누를 수 있어서 이런 일이 됩니다. 뒤의 항을 앞의 항으로 나누면 빼 둔 매장을 뺀 모든 매장에서 값이 $1$보다 작은 가역원이 나옵니다.

가역원의 매장의 값은 절댓값의 곱이 중복까지 세어 $1$입니다. 나머지가 모두 $1$보다 작으면 빼 둔 하나는 $1$보다 클 수밖에 없습니다.

## 증명

:::idea
(1)은 매장의 값을 따로 누르는 정리에서 비율을 알맞게 정한 것이다. (2)는 (1)을 되풀이한 귀납이다. 길이가 아이디얼의 개수보다 하나 큰 열을 잡으면 비둘기집 원리로 같은 주 아이디얼을 생성하는 두 항이 나온다.
:::

:::hint
아이디얼 안의 노름이 작은 원소의 (2)를 아이디얼 $\mathcal{O}_K$에 쓴다. $i \ne k$에서 $\lambda_i t = \frac{1}{2}|\sigma_i(a)|$이 되게 하려면 $\lambda_k$는 얼마여야 하는가?
:::

:::hint
노름이 $\mathsf{B}_K$ 이하인 주 아이디얼은 유한 개이다. 그 개수보다 긴 열에서는 무슨 일이 일어나는가?
:::

:::proof
**(1)** [[small-elements-in-ideals|아이디얼 안의 노름이 작은 원소]]의 (2)를 $I = \mathcal{O}_K$에 쓰고, 그때의 양수를 $t$라 하자. $i \ne k$인 모든 $i$에서 $\sigma_i(a) \ne 0$이므로
$$
\lambda_i = \frac{|\sigma_i(a)|}{2t}
$$
는 양수이다. $i \ne k$이고 $i \le r$인 모든 $\lambda_i$와 $i \ne k$이고 $i > r$인 모든 $\lambda_i^2$의 곱을 $Q$라 하자. $r + s = 1$이면 빈 곱이고 $Q = 1$이다. $Q > 0$이다. $k \le r$이면 $\lambda_k = Q^{-1}$, $k > r$이면 $\lambda_k = \sqrt{Q^{-1}}$로 둔다([[square-root-exists|제곱근의 존재]]). 그러면
$$
\lambda_1 \cdots \lambda_r \cdot \lambda_{r+1}^2 \cdots \lambda_{r+s}^2 = 1
$$
이다. 따라서 $b \in \mathcal{O}_K$이고 $b \ne 0$이며 모든 $i$에서 $|\sigma_i(b)| \le \lambda_i t$이고 $|\operatorname{Nm}_K(b)| \le \mathsf{B}_K\,[\mathcal{O}_K : \mathcal{O}_K] = \mathsf{B}_K$인 $b$가 있다. $i \ne k$이면 $\lambda_i t = \frac{1}{2}|\sigma_i(a)|$이다.

**(2)** $m$에 대한 귀납으로 보인다. $m = 1$이면 $a = 1$에 (1)을 써서 얻은 $b$를 $a_1$로 둔다. 길이 $m$인 열 $a_1, \dots, a_m$이 조건을 만족한다고 하자. $a = a_m$에 (1)을 써서 얻은 $b$를 $a_{m+1}$로 둔다. $i \ne k$이면 $|\sigma_i(a_m)| > 0$이므로
$$
\begin{aligned}
|\sigma_i(a_{m+1})| &\le \tfrac{1}{2}\,|\sigma_i(a_m)| \\
&< |\sigma_i(a_m)|
\end{aligned}
$$
이다. $j < m$이면 귀납 가정에서 $|\sigma_i(a_m)| < |\sigma_i(a_j)|$이므로 $|\sigma_i(a_{m+1})| < |\sigma_i(a_j)|$이다. 따라서 길이 $m + 1$인 열도 조건을 만족한다. 각 단계에서 쓰는 것은 조건을 만족하는 길이 $m + 1$인 열이 있다는 것뿐이다.

**(3)** [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $\mathsf{B}_K < T$인 자연수 $T$가 있다. [[norm-of-an-ideal|정수환의 아이디얼과 노름]]의 (5)의 (ii)에 의해 노름이 $T$ 이하인 $\{0\}$이 아닌 아이디얼은 유한 개이다. 그 개수를 $N$이라 하고, (2)에서 길이 $N + 1$인 열 $a_1, \dots, a_{N+1}$을 잡는다. 같은 항목의 (2)의 (ii)에 의해 $[\mathcal{O}_K : a_j\mathcal{O}_K] = |\operatorname{Nm}_K(a_j)| \le T$이다. [[pigeonhole-principle|비둘기집 원리]]의 2번에 의해 $a_j\mathcal{O}_K = a_l\mathcal{O}_K$이고 $j < l$인 $j$, $l$이 있다.

$u = a_l a_j^{-1}$로 두자. $a_l \in a_j\mathcal{O}_K$이므로 $u \in \mathcal{O}_K$이고, $a_j \in a_l\mathcal{O}_K$이므로 $u^{-1} = a_j a_l^{-1} \in \mathcal{O}_K$이다. 따라서 $u \in \mathcal{O}_K^{\times}$이다. $i \ne k$이면
$$
\begin{aligned}
|\sigma_i(u)| &= |\sigma_i(a_l)|\,|\sigma_i(a_j)|^{-1} \\
&< 1
\end{aligned}
$$
이다([[embeddings-of-a-number-field|수체의 매장]]의 (1)의 (i), 복소수의 절댓값의 (3), (4)).

**(4)** 가역원의 로그 매장의 (2)에 의해 $\operatorname{Lg}_K(u)$의 좌표의 합은 $0$이다. $i \ne k$이면 $0 < |\sigma_i(u)| < 1$이므로 $i$번째 좌표는 음수이다([[natural-logarithm|자연로그]]의 (3)). $r + s \ge 2$이므로 이런 $i$가 적어도 하나 있고, 이 좌표들의 합은 음수이다. 따라서 $k$번째 좌표는 양수이고, $\ln|\sigma_k(u)| > 0$에서 $|\sigma_k(u)| > 1$이다.

**(5)** 첫 문장은 $i \ne k$인 $i$가 없다는 것이다. $r + s = 1$이면 $k = 1$이고, 로그 매장의 하나뿐인 좌표는 가역원의 로그 매장의 (2)에 의해 $0$이므로 $\ln|\sigma_1(u)| = 0$이고 $|\sigma_1(u)| = 1$이다.
:::

## 예시와 반례

:::example[ℚ(√3) 에서 같은 아이디얼을 생성하는 두 원소]
$K = \iota(\mathbb{Q})(\sqrt{3})$에서 $i_K$를 앞에 둔 열과 $k = 1$을 씁시다. $a_1 = 1 - \sqrt{3}$과 $a_2 = 5 + 3\sqrt{3}$의 노름은 둘 다 $-2$입니다. 둘째 매장의 값은 $1 + \sqrt{3} \approx 2.73$과 $5 - 3\sqrt{3} \approx -0.196$이므로 뒤의 항이 더 작습니다. 두 원소의 비는
$$
\begin{aligned}
\frac{5 + 3\sqrt{3}}{1 - \sqrt{3}} &= \frac{(5 + 3\sqrt{3})(1 + \sqrt{3})}{-2} \\
&= -7 - 4\sqrt{3}
\end{aligned}
$$
입니다. $7^2 - 3 \cdot 4^2 = 1$이므로 가역원이고, 둘째 매장의 값 $-7 + 4\sqrt{3}$의 절댓값은 약 $0.072$입니다. (4)대로 첫째 매장의 값의 절댓값은 약 $13.93$으로 $1$보다 큽니다.
:::

:::example[유형이 (3, 0)인 수체의 세 가역원]
$\gamma$가 $X^3 - 3X + 1$의 근인 $K = \iota(\mathbb{Q})(\gamma)$의 유형은 $(3, 0)$입니다. $X^3 - 3X + 1$의 근은 약 $1.532$, $0.347$, $-1.879$입니다. $\gamma$는 상수항이 $1$이어서 가역원이고, 매장의 값 가운데 하나만 절댓값이 $1$보다 작습니다. 그래서 $\gamma^{-1}$은 절댓값이 $1$보다 큰 매장의 값이 하나뿐인 가역원입니다. 그 값은 약 $0.653$, $2.879$, $-0.532$입니다. 큰 값은 $\gamma$를 $0.347$ 근처의 근으로 보내는 매장에서 나옵니다. 다른 두 매장에서만 큰 가역원도 있습니다. $x$를 $x^2 - 2$로 바꾸면 $1.532$, $0.347$, $-1.879$가 차례로 $0.347$, $-1.879$, $1.532$로 옮겨 가므로, $\gamma^2 - 2$의 역원은 $\gamma$를 $1.532$ 근처의 근으로 보내는 매장에서만 크고, $(\gamma^2 - 2)^2 - 2$의 역원은 나머지 한 매장에서만 큽니다.
:::

:::counterexample[값의 절댓값이 1 보다 작아야 한다는 조건을 모든 매장에 걸면]
(3)에서 매장 하나를 빼 두지 않으면 그런 가역원은 없습니다. 노름의 절댓값은 매장의 값의 절댓값의 곱이므로, 모든 매장에서 값의 절댓값이 $1$보다 작으면 노름의 절댓값도 $1$보다 작아서 $1$이 될 수 없습니다.
:::

:::counterexample[노름만 유계인 두 원소의 비는 가역원이 아닐 수 있다]
$K = \iota(\mathbb{Q})(i)$에서 $2 + i$와 $2 - i$의 노름은 둘 다 $5$이지만 비 $\frac{2 + i}{2 - i} = \frac{3 + 4i}{5}$는 정수환에 들지 않습니다. 두 원소가 생성하는 주 아이디얼이 다르기 때문입니다. (3)의 증명이 노름이 같은 두 항이 아니라 주 아이디얼이 같은 두 항을 찾는 까닭입니다.
:::

## 확인 질문

:::check[(1)에서 줄이는 비율 1/2 을 다른 수로 바꾸어도 될까요?]
$1$보다 작은 양수이면 됩니다. (2)에서 필요한 것은 다음 항의 값이 앞 항의 값보다 작다는 것뿐입니다. 비율을 $c$로 바꾸면 증명의 $\lambda_i$를 $c\,|\sigma_i(a)|/t$로 두면 되고, 노름의 상한 $\mathsf{B}_K$는 그대로입니다.
:::

:::check[빼 둔 매장이 실매장이 아니면 켤레를 취한 매장에서도 값이 클까요?]
그렇습니다. $k > r$이면 $\overline{\sigma_k}(u)$의 절댓값은 $|\sigma_k(u)|$와 같으므로 둘 다 $1$보다 큽니다. 유형에 맞춘 매장의 열에서는 하나로 세지만 $\operatorname{Emb}(K)$에서는 두 매장입니다.
:::

:::check[(3)의 가역원은 1의 거듭제곱근일 수 있을까요?]
$r + s \ge 2$이면 없습니다. $1$의 거듭제곱근은 모든 매장의 값의 절댓값이 $1$인데, (3)의 가역원에는 절댓값이 $1$보다 작은 매장의 값이 있습니다. $r + s = 1$이면 반대로 모든 가역원이 $1$의 거듭제곱근입니다.
:::
